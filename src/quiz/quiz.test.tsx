import React from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

import { Quiz } from "./quiz";
import { type QuizProps } from "./types";
import { useQuiz } from "./use-quiz";

const ControlledQuiz = ({ disabled, required }: Partial<QuizProps<number>>) => {
	const { questions } = useQuiz({
		initialQuestions: [
			{
				question: "Lorem ipsum dolor sit amet",
				answers: [
					{ label: "Option 1", value: 1 },
					{ label: "Option 2", value: 2 },
					{ label: "Option 3", value: 3 },
				],
				correctAnswer: 1,
			},
			{
				question: "Consectetur adipiscing elit",
				answers: [
					{ label: "Option 1", value: 1 },
					{ label: "Option 2", value: 2 },
					{ label: "Option 3", value: 3 },
				],
				correctAnswer: 2,
			},
			{
				question: "Fugit itaque delectus voluptatem alias aliquid",
				answers: [
					{ label: "Option 1", value: 1 },
					{ label: "Option 2", value: 2 },
					{ label: "Option 3", value: 3 },
				],
				correctAnswer: 3,
			},
		],
		validationMessages: {
			correct: "Correct",
			incorrect: "Incorrect",
		},
		passingPercent: 80,
	});

	return <Quiz questions={questions} disabled={disabled} required={required} />;
};

describe("<Quiz />", () => {
	it("returns focus to the selected answer when tabbing back from the next question", async () => {
		const user = userEvent.setup();
		render(<ControlledQuiz />);

		const [first, second] = screen.getAllByRole("radiogroup");
		const options = within(first).getAllByRole("radio");
		await user.tab();
		expect(options[0]).toHaveFocus();

		await user.keyboard("{ArrowDown}");
		expect(options[1]).toHaveFocus();
		expect(options[1]).toBeChecked();

		await user.tab();
		expect(within(second).getAllByRole("radio")[0]).toHaveFocus();
		await user.tab({ shift: true });
		expect(options[1]).toHaveFocus();
		expect(options[1]).toBeChecked();
	});

	it("should render as list", () => {
		render(<ControlledQuiz />);

		expect(screen.getByRole("list")).toBeInTheDocument();
		expect(screen.getAllByRole("listitem")).toHaveLength(3);
	});

	it("should render the questions with their position correctly", () => {
		render(<ControlledQuiz />);

		expect(
			screen.getByRole("radiogroup", {
				name: "1. Lorem ipsum dolor sit amet",
			}),
		).toBeInTheDocument();

		expect(
			screen.getByRole("radiogroup", {
				name: "2. Consectetur adipiscing elit",
			}),
		).toBeInTheDocument();

		expect(
			screen.getByRole("radiogroup", {
				name: "3. Fugit itaque delectus voluptatem alias aliquid",
			}),
		).toBeInTheDocument();
	});

	it("should reflect the selected answers correctly", async () => {
		render(<ControlledQuiz />);

		const question1 = screen.getByRole("radiogroup", {
			name: "1. Lorem ipsum dolor sit amet",
		});
		const question1Option = within(question1).getByRole("radio", {
			name: "Option 1",
		});

		const question2 = screen.getByRole("radiogroup", {
			name: "2. Consectetur adipiscing elit",
		});
		const question2Option = within(question2).getByRole("radio", {
			name: "Option 3",
		});

		expect(question1Option).not.toBeChecked();
		expect(question2Option).not.toBeChecked();

		await userEvent.click(question1Option);
		await userEvent.click(question2Option);

		expect(question1Option).toBeChecked();
		expect(question2Option).toBeChecked();
	});

	it("should mark all questions as disabled if `disabled` is `true`", () => {
		render(<ControlledQuiz disabled />);

		const answers = screen.getAllByRole("radio");

		answers.forEach((answer) => {
			expect(answer).toHaveAttribute("aria-disabled", "true");
		});
	});

	it("should mark all questions as required if `required` is `true`", () => {
		render(<ControlledQuiz required />);

		const questions = screen.getAllByRole("radiogroup");

		questions.forEach((question) => {
			expect(question).toBeRequired();
		});
	});

	it("should render action buttons when answers have action configuration", async () => {
		const actionHandlers = {
			q1a1: vi.fn(),
			q1a2: vi.fn(),
			q2a1: vi.fn(),
		};

		const questions = [
			{
				question: "Question 1",
				answers: [
					{
						label: "Answer 1",
						value: 1,
						action: {
							onClick: actionHandlers.q1a1,
							ariaLabel: "Practice Answer 1",
						},
					},
					{
						label: "Answer 2",
						value: 2,
						action: {
							onClick: actionHandlers.q1a2,
							ariaLabel: "Practice Answer 2",
						},
					},
					{ label: "Answer 3", value: 3 },
				],
				correctAnswer: 1,
			},
			{
				question: "Question 2",
				answers: [
					{
						label: "Answer A",
						value: 1,
						action: {
							onClick: actionHandlers.q2a1,
							ariaLabel: "Practice Answer A",
						},
					},
					{ label: "Answer B", value: 2 },
				],
				correctAnswer: 1,
			},
		];

		render(<Quiz questions={questions} />);

		const question1Button1 = screen.getByRole("button", {
			name: "Practice Answer 1",
		});
		const question1Button2 = screen.getByRole("button", {
			name: "Practice Answer 2",
		});
		const question2Button1 = screen.getByRole("button", {
			name: "Practice Answer A",
		});

		expect(question1Button1).toBeInTheDocument();
		expect(question1Button2).toBeInTheDocument();
		expect(question2Button1).toBeInTheDocument();

		await userEvent.click(question1Button1);
		await userEvent.click(question1Button2);
		await userEvent.click(question2Button1);

		expect(actionHandlers.q1a1).toHaveBeenCalledTimes(1);
		expect(actionHandlers.q1a2).toHaveBeenCalledTimes(1);
		expect(actionHandlers.q2a1).toHaveBeenCalledTimes(1);
	});

	it("should have unique action button aria-describedby IDs across questions with the same answer values", () => {
		const sharedAnswers = [
			{
				label: "Option 1",
				value: 1,
				action: { onClick: vi.fn(), ariaLabel: "Speak option 1" },
			},
			{
				label: "Option 2",
				value: 2,
				action: { onClick: vi.fn(), ariaLabel: "Speak option 2" },
			},
		];

		render(
			<Quiz
				questions={[
					{ question: "Question 1", answers: sharedAnswers, correctAnswer: 1 },
					{ question: "Question 2", answers: sharedAnswers, correctAnswer: 1 },
				]}
			/>,
		);

		const question1 = screen.getByRole("radiogroup", {
			name: "1. Question 1",
		});
		const question2 = screen.getByRole("radiogroup", {
			name: "2. Question 2",
		});

		const speak1A = within(question1).getByRole("button", {
			name: "Speak option 1",
		});
		const speak1B = within(question1).getByRole("button", {
			name: "Speak option 2",
		});
		const speak2A = within(question2).getByRole("button", {
			name: "Speak option 1",
		});
		const speak2B = within(question2).getByRole("button", {
			name: "Speak option 2",
		});

		const id1A = speak1A.getAttribute("aria-describedby")!;
		const id1B = speak1B.getAttribute("aria-describedby")!;
		const id2A = speak2A.getAttribute("aria-describedby")!;
		const id2B = speak2B.getAttribute("aria-describedby")!;

		expect(new Set([id1A, id1B, id2A, id2B]).size).toBe(4);

		expect(within(question1).getByText("Option 1").id).toBe(id1A);
		expect(within(question1).getByText("Option 2").id).toBe(id1B);
		expect(within(question2).getByText("Option 1").id).toBe(id2A);
		expect(within(question2).getByText("Option 2").id).toBe(id2B);
	});

	it("should not render action buttons when answers do not have action configuration", () => {
		const questions = [
			{
				question: "Question 1",
				answers: [
					{ label: "Answer 1", value: 1 },
					{ label: "Answer 2", value: 2 },
				],
				correctAnswer: 1,
			},
		];

		render(<Quiz questions={questions} />);

		const buttons = screen.queryAllByRole("button");
		expect(buttons).toHaveLength(0);
	});

	it("should render audio and transcript when question has audioUrl", () => {
		const questions = [
			{
				question: "Question with audio",
				answers: [
					{ label: "Answer 1", value: 1 },
					{ label: "Answer 2", value: 2 },
				],
				correctAnswer: 1,
				audioUrl: "test-audio.mp3",
				audioAriaLabel: "Audio for question",
				transcript: "<p>Test transcript</p>",
			},
		];

		render(<Quiz questions={questions} />);

		const audio = screen.getByLabelText("Audio for question");
		expect(audio).toBeInTheDocument();
		expect(audio.tagName).toBe("AUDIO");
		expect(audio).toHaveAttribute("src", "test-audio.mp3");

		const transcript = screen.getByText("Transcript");
		expect(transcript).toBeInTheDocument();
	});

	it("should pass audioStartTime and audioFinishTime to questions with audio segments", () => {
		const questions = [
			{
				question: "Question with audio segment",
				answers: [
					{ label: "Answer 1", value: 1 },
					{ label: "Answer 2", value: 2 },
				],
				correctAnswer: 1,
				audioUrl: "test-audio.mp3",
				audioAriaLabel: "Audio segment for question",
				transcript: "<p>Test transcript</p>",
				audioStartTime: 3,
				audioFinishTime: 8,
			},
		];

		render(<Quiz questions={questions} />);

		const audio = screen.getByLabelText("Audio segment for question");
		expect(audio).toBeInTheDocument();
		expect(audio).toHaveAttribute("src", "test-audio.mp3#t=3");
	});
});

// ------------------------------
// Type tests
// ------------------------------
// Quiz without explicit type
<Quiz
	questions={[
		{
			question: "Lorem ipsum dolor sit amet",
			answers: [
				{ label: "Option 1", value: "1" },
				// @ts-expect-error - values must have the same type
				{ label: "Option 2", value: 2 },
				// @ts-expect-error - values must have the same type
				{ label: "Option 3", value: 3 },
			],
		},
	]}
/>;

// Quiz with `number` type
<Quiz<number>
	questions={[
		{
			question: "Lorem ipsum dolor sit amet",
			answers: [
				// @ts-expect-error - `value` type must be in accordance with the specified type
				{ label: "Option 1", value: "1" },
				{ label: "Option 2", value: 2 },
				{ label: "Option 3", value: 3 },
			],
			correctAnswer: 1,
		},
	]}
/>;

// Quiz with `string` type
<Quiz<string>
	questions={[
		{
			question: "Lorem ipsum dolor sit amet",
			answers: [
				// @ts-expect-error - `value` type must be in accordance with the specified type
				{ label: "Option 1", value: 1 },
				{ label: "Option 2", value: "2" },
				{ label: "Option 3", value: "3" },
			],
		},
	]}
/>;

// Quiz with `value` as number and `selectedAnswer` as string
<Quiz<number>
	questions={[
		{
			question: "Lorem ipsum dolor sit amet",
			answers: [
				{ label: "Option 1", value: 1 },
				{ label: "Option 2", value: 2 },
				{ label: "Option 3", value: 3 },
			],
			// @ts-expect-error - `value` and `selectedAnswer` must have the same type
			selectedAnswer: "1",
		},
	]}
/>;

// Quiz with `value` as string and `selectedAnswer` as number
<Quiz<string>
	questions={[
		{
			question: "Lorem ipsum dolor sit amet",
			answers: [
				{ label: "Option 1", value: "1" },
				{ label: "Option 2", value: "2" },
				{ label: "Option 3", value: "3" },
			],
			// @ts-expect-error - `value` and `selectedAnswer` must have the same type
			selectedAnswer: 1,
		},
	]}
/>;

// Quiz with `value` as number and `correctAnswer` as string
<Quiz<number>
	questions={[
		{
			question: "Lorem ipsum dolor sit amet",
			answers: [
				{ label: "Option 1", value: 1 },
				{ label: "Option 2", value: 2 },
				{ label: "Option 3", value: 3 },
			],
			// @ts-expect-error - `value` and `selectedAnswer` must have the same type
			correctAnswer: "1",
		},
	]}
/>;

// Quiz with `value` as string and `correctAnswer` as number
<Quiz<string>
	questions={[
		{
			question: "Lorem ipsum dolor sit amet",
			answers: [
				{ label: "Option 1", value: "1" },
				{ label: "Option 2", value: "2" },
				{ label: "Option 3", value: "3" },
			],
			// @ts-expect-error - `value` and `selectedAnswer` must have the same type
			correctAnswer: 1,
		},
	]}
/>;

// Type tests for audio segment props in Quiz
<Quiz
	questions={[
		{
			question: "Audio segment question",
			answers: [{ label: "Option 1", value: 1 }],
			correctAnswer: 1,
			audioUrl: "test-audio.mp3",
			audioAriaLabel: "Audio segment",
			transcript: "<p>Transcript</p>",
			audioStartTime: 0,
			audioFinishTime: 5,
		},
	]}
/>;

// Should error if audioStartTime is present without audioUrl
<Quiz
	questions={[
		// @ts-expect-error audioStartTime not allowed without audioUrl
		{
			question: "Audio segment question",
			answers: [{ label: "Option 1", value: 1 }],
			correctAnswer: 1,
			audioStartTime: 0,
		},
	]}
/>;

// Should error if audioFinishTime is present without audioUrl
<Quiz
	questions={[
		// @ts-expect-error audioFinishTime not allowed without audioUrl
		{
			question: "Audio segment question",
			answers: [{ label: "Option 1", value: 1 }],
			correctAnswer: 1,
			audioFinishTime: 5,
		},
	]}
/>;

// Should error if audioStartTime is not a number
<Quiz
	questions={[
		{
			question: "Audio segment question",
			answers: [{ label: "Option 1", value: 1 }],
			correctAnswer: 1,
			audioUrl: "test-audio.mp3",
			audioAriaLabel: "Audio segment",
			transcript: "<p>Transcript</p>",
			// @ts-expect-error audioStartTime must be a number
			audioStartTime: "0",
		},
	]}
/>;

// Should error if audioFinishTime is not a number
<Quiz
	questions={[
		{
			question: "Audio segment question",
			answers: [{ label: "Option 1", value: 1 }],
			correctAnswer: 1,
			audioUrl: "test-audio.mp3",
			audioAriaLabel: "Audio segment",
			transcript: "<p>Transcript</p>",
			// @ts-expect-error audioFinishTime must be a number
			audioFinishTime: "5",
		},
	]}
/>;
