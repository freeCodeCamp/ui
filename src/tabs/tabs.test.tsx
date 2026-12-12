import React, { useState } from "react";
import userEvent from "@testing-library/user-event";
import {
	render,
	screen,
	fireEvent,
	waitFor,
	type RenderResult,
} from "@testing-library/react";

import { Tabs, TabsList, TabsTrigger, TabsContent } from ".";

const getTab = (name: string) => screen.getByRole("tab", { name });

const getPanel = (name: string) => {
	const controls = getTab(name).getAttribute("aria-controls");
	const panel = screen
		.getAllByRole("tabpanel", { hidden: true })
		.find(({ id }) => id === controls);
	if (!panel) {
		throw new Error(`No panel is linked to the "${name}" tab`);
	}
	return panel;
};

const expectSelected = (name: string) => {
	for (const tab of screen.getAllByRole("tab")) {
		expect(tab).toHaveAttribute(
			"aria-selected",
			String(tab.textContent === name),
		);
	}
	expect(getPanel(name)).toHaveTextContent(`Panel ${name}`);
};

// Serializes the rendered markup with sorted attributes, no class names, and a
// stable id prefix, so the snapshot pins the attributes consumers rely on.
const normalizeMarkup = ({ container }: RenderResult) => {
	/* eslint-disable testing-library/no-node-access */
	const clone = container.cloneNode(true) as HTMLElement;
	for (const element of clone.querySelectorAll("*")) {
		const attributes = [...element.attributes]
			.filter(({ name }) => name !== "class")
			.sort((first, second) => first.name.localeCompare(second.name));
		for (const { name } of [...element.attributes]) {
			element.removeAttribute(name);
		}
		for (const { name, value } of attributes) {
			element.setAttribute(name, value);
		}
	}
	/* eslint-enable testing-library/no-node-access */
	const baseId = screen
		.getAllByRole("tab")[0]
		.id.replace(/-trigger-[^-]+$/, "");
	const markup = clone.innerHTML
		.split(baseId)
		.join("BASE_ID")
		.split("><")
		.join(">\n<");
	return `\n${markup}\n`;
};

type TabsProps = React.ComponentProps<typeof Tabs>;
type TabsListProps = React.ComponentProps<typeof TabsList>;

const ThreeTabs = ({
	listProps,
	disabledValue,
	...props
}: TabsProps & { listProps?: TabsListProps; disabledValue?: string }) => (
	<>
		<button type="button">Before</button>
		<Tabs {...props}>
			<TabsList {...listProps}>
				{["a", "b", "c"].map((value) => (
					<TabsTrigger
						key={value}
						value={value}
						disabled={value === disabledValue}
					>
						{value}
					</TabsTrigger>
				))}
			</TabsList>
			{["a", "b", "c"].map((value) => (
				<TabsContent key={value} value={value}>
					Panel {value}
				</TabsContent>
			))}
		</Tabs>
		<button type="button">After</button>
	</>
);

describe("<Tabs />", () => {
	it("should show the panel matching the clicked trigger when panels are in a different order from triggers", async () => {
		const user = userEvent.setup();
		render(
			<Tabs defaultValue="a">
				<TabsList>
					<TabsTrigger value="a">a</TabsTrigger>
					<TabsTrigger value="b">b</TabsTrigger>
				</TabsList>
				<TabsContent value="b">Panel b</TabsContent>
				<TabsContent value="a">Panel a</TabsContent>
			</Tabs>,
		);

		await user.click(getTab("b"));

		expectSelected("b");
		expect(getPanel("a")).toBeEmptyDOMElement();
	});

	it("should report a new value without moving the selection while controlled", async () => {
		const user = userEvent.setup();
		const onValueChange = vi.fn();
		render(<ThreeTabs value="b" onValueChange={onValueChange} />);

		await user.click(getTab("c"));

		expect(onValueChange).toHaveBeenCalled();
		for (const [value] of onValueChange.mock.calls) {
			expect(value).toBe("c");
		}
		expectSelected("b");
	});

	it("should follow the value once the parent updates it", async () => {
		const user = userEvent.setup();
		const Controlled = () => {
			const [value, setValue] = useState("a");
			return <ThreeTabs value={value} onValueChange={setValue} />;
		};
		render(<Controlled />);

		await user.click(getTab("c"));

		expect(getTab("c")).toHaveAttribute("aria-selected", "true");
		expect(getPanel("c")).toHaveTextContent("Panel c");
	});

	it.each([
		["defaultValue", { defaultValue: "b" }],
		["value", { value: "b" }],
	])(
		"should show the panel for %s on mount without reporting a change",
		(_, props) => {
			const onValueChange = vi.fn();
			render(<ThreeTabs {...props} onValueChange={onValueChange} />);

			expectSelected("b");
			expect(onValueChange).not.toHaveBeenCalled();
		},
	);

	it("should select nothing and show no panel content when no value is given", () => {
		render(<ThreeTabs />);

		for (const tab of screen.getAllByRole("tab")) {
			expect(tab).toHaveAttribute("aria-selected", "false");
		}
		for (const panel of screen.getAllByRole("tabpanel", { hidden: true })) {
			expect(panel).toBeEmptyDOMElement();
		}
	});

	it("should not report a change when selecting the selected tab", async () => {
		const user = userEvent.setup();
		const onValueChange = vi.fn();
		render(<ThreeTabs defaultValue="a" onValueChange={onValueChange} />);

		await user.click(getTab("a"));

		expect(onValueChange).not.toHaveBeenCalled();
	});

	it("should keep the selection when a trigger is inserted before it, and navigate in the new order", async () => {
		const user = userEvent.setup();
		const onValueChange = vi.fn();
		const Dynamic = ({ showFirst }: { showFirst: boolean }) => (
			<Tabs defaultValue="b" onValueChange={onValueChange}>
				<TabsList>
					{showFirst && <TabsTrigger value="first">first</TabsTrigger>}
					<TabsTrigger value="b">b</TabsTrigger>
					<TabsTrigger value="c">c</TabsTrigger>
				</TabsList>
				<TabsContent value="first">Panel first</TabsContent>
				<TabsContent value="b">Panel b</TabsContent>
				<TabsContent value="c">Panel c</TabsContent>
			</Tabs>
		);
		const { rerender } = render(<Dynamic showFirst={false} />);

		rerender(<Dynamic showFirst />);

		expectSelected("b");
		expect(onValueChange).not.toHaveBeenCalled();

		await user.tab();
		await user.keyboard("{ArrowLeft}");

		await waitFor(() => expect(getTab("first")).toHaveFocus());
		expectSelected("first");
	});

	describe("keyboard", () => {
		it.each<{
			name: string;
			props: Omit<React.ComponentProps<typeof ThreeTabs>, "defaultValue">;
			start: string;
			keys: string;
			expected: string;
		}>([
			{
				name: "ArrowRight moves to the next tab",
				props: {},
				start: "b",
				keys: "{ArrowRight}",
				expected: "c",
			},
			{
				name: "ArrowLeft moves to the previous tab",
				props: {},
				start: "b",
				keys: "{ArrowLeft}",
				expected: "a",
			},
			{
				name: "ArrowRight wraps from the last tab",
				props: {},
				start: "c",
				keys: "{ArrowRight}",
				expected: "a",
			},
			{
				name: "ArrowLeft wraps from the first tab",
				props: {},
				start: "a",
				keys: "{ArrowLeft}",
				expected: "c",
			},
			{
				name: "ArrowDown is ignored when horizontal",
				props: {},
				start: "b",
				keys: "{ArrowDown}",
				expected: "b",
			},
			{
				name: "ArrowRight moves to the previous tab in rtl",
				props: { dir: "rtl" },
				start: "b",
				keys: "{ArrowRight}",
				expected: "a",
			},
			{
				name: "ArrowLeft moves to the next tab in rtl",
				props: { dir: "rtl" },
				start: "b",
				keys: "{ArrowLeft}",
				expected: "c",
			},
			{
				name: "ArrowDown moves to the next tab when vertical",
				props: { orientation: "vertical" },
				start: "b",
				keys: "{ArrowDown}",
				expected: "c",
			},
			{
				name: "ArrowUp moves to the previous tab when vertical",
				props: { orientation: "vertical" },
				start: "b",
				keys: "{ArrowUp}",
				expected: "a",
			},
			{
				name: "ArrowRight is ignored when vertical",
				props: { orientation: "vertical" },
				start: "b",
				keys: "{ArrowRight}",
				expected: "b",
			},
			{
				name: "Home moves to the first tab",
				props: {},
				start: "b",
				keys: "{Home}",
				expected: "a",
			},
			{
				name: "End moves to the last tab",
				props: {},
				start: "b",
				keys: "{End}",
				expected: "c",
			},
			{
				name: "PageUp moves to the first tab",
				props: {},
				start: "b",
				keys: "{PageUp}",
				expected: "a",
			},
			{
				name: "PageDown moves to the last tab",
				props: {},
				start: "b",
				keys: "{PageDown}",
				expected: "c",
			},
			{
				name: "ArrowRight stops at the last tab without loop",
				props: { listProps: { loop: false } },
				start: "c",
				keys: "{ArrowRight}",
				expected: "c",
			},
			{
				name: "ArrowLeft stops at the first tab without loop",
				props: { listProps: { loop: false } },
				start: "a",
				keys: "{ArrowLeft}",
				expected: "a",
			},
			{
				name: "ArrowRight skips a disabled tab",
				props: { disabledValue: "b" },
				start: "a",
				keys: "{ArrowRight}",
				expected: "c",
			},
			{
				name: "Shift+ArrowRight is ignored",
				props: {},
				start: "b",
				keys: "{Shift>}{ArrowRight}{/Shift}",
				expected: "b",
			},
		])("$name", async ({ props, start, keys, expected }) => {
			const user = userEvent.setup();
			render(<ThreeTabs {...props} defaultValue={start} />);

			await user.click(screen.getByRole("button", { name: "Before" }));
			await user.tab();
			expect(getTab(start)).toHaveFocus();

			await user.keyboard(keys);

			await waitFor(() => expect(getTab(expected)).toHaveFocus());
			expectSelected(expected);
		});

		it("should move focus without selecting in manual mode, and select on Enter", async () => {
			const user = userEvent.setup();
			render(<ThreeTabs defaultValue="a" activationMode="manual" />);

			await user.tab();
			await user.tab();
			await user.keyboard("{ArrowRight}");

			await waitFor(() => expect(getTab("b")).toHaveFocus());
			expectSelected("a");

			await user.keyboard("{Enter}");

			expectSelected("b");
		});

		it("should select the focused tab on Space in manual mode", async () => {
			const user = userEvent.setup();
			render(<ThreeTabs defaultValue="a" activationMode="manual" />);

			await user.tab();
			await user.tab();
			await user.keyboard("{ArrowRight}");
			await waitFor(() => expect(getTab("b")).toHaveFocus());
			await user.keyboard(" ");

			expectSelected("b");
		});

		it("should stop navigating when the consumer's key handler prevents the default", async () => {
			const user = userEvent.setup();
			render(
				<Tabs defaultValue="a">
					<TabsList>
						<TabsTrigger
							value="a"
							onKeyDown={(event) => event.preventDefault()}
						>
							a
						</TabsTrigger>
						<TabsTrigger value="b">b</TabsTrigger>
					</TabsList>
					<TabsContent value="a">Panel a</TabsContent>
					<TabsContent value="b">Panel b</TabsContent>
				</Tabs>,
			);

			await user.tab();
			await user.keyboard("{ArrowRight}");

			expect(getTab("a")).toHaveFocus();
			expectSelected("a");
		});
	});

	describe("focus", () => {
		it("should land on the selected tab when tabbing into the list", async () => {
			const user = userEvent.setup();
			render(<ThreeTabs defaultValue="b" />);

			await user.click(screen.getByRole("button", { name: "Before" }));
			await user.tab();

			expect(getTab("b")).toHaveFocus();
		});

		it("should land on the first enabled tab when nothing is selected", async () => {
			const user = userEvent.setup();
			render(<ThreeTabs disabledValue="a" activationMode="manual" />);

			await user.click(screen.getByRole("button", { name: "Before" }));
			await user.tab();

			expect(getTab("b")).toHaveFocus();
		});

		it("should return to the last focused tab when nothing is selected", async () => {
			const user = userEvent.setup();
			render(<ThreeTabs activationMode="manual" />);

			await user.click(screen.getByRole("button", { name: "Before" }));
			await user.tab();
			await user.keyboard("{ArrowRight}");
			await waitFor(() => expect(getTab("b")).toHaveFocus());
			await user.tab();
			expect(screen.getByRole("button", { name: "After" })).toHaveFocus();
			await user.tab({ shift: true });

			expect(getTab("b")).toHaveFocus();
		});

		it("should leave the group on Shift+Tab from a tab", async () => {
			const user = userEvent.setup();
			render(<ThreeTabs defaultValue="b" />);

			await user.click(screen.getByRole("button", { name: "Before" }));
			await user.tab();
			expect(getTab("b")).toHaveFocus();
			await user.tab({ shift: true });

			expect(screen.getByRole("button", { name: "Before" })).toHaveFocus();
		});
	});

	describe("mouse", () => {
		it("should select on a left-button mousedown, before any click", () => {
			render(<ThreeTabs defaultValue="a" />);

			fireEvent.mouseDown(getTab("b"), { button: 0 });

			expectSelected("b");
			expect(getTab("b")).toHaveFocus();
		});

		it("should select on click in manual mode", async () => {
			const user = userEvent.setup();
			render(<ThreeTabs defaultValue="a" activationMode="manual" />);

			await user.click(getTab("b"));

			expect(getTab("b")).toHaveAttribute("aria-selected", "true");
			expect(getPanel("b")).toHaveTextContent("Panel b");
		});

		it.each([
			["a right-button mousedown", { button: 2 }],
			["a Ctrl+mousedown", { button: 0, ctrlKey: true }],
		])("should not select on %s", (_, init) => {
			render(<ThreeTabs defaultValue="a" />);

			fireEvent.mouseDown(getTab("b"), init);

			expect(getTab("b")).toHaveAttribute("aria-selected", "false");
		});

		it("should not select when the consumer's mousedown handler prevents the default", () => {
			render(
				<Tabs defaultValue="a">
					<TabsList>
						<TabsTrigger value="a">a</TabsTrigger>
						<TabsTrigger
							value="b"
							onMouseDown={(event) => event.preventDefault()}
						>
							b
						</TabsTrigger>
					</TabsList>
					<TabsContent value="a">Panel a</TabsContent>
					<TabsContent value="b">Panel b</TabsContent>
				</Tabs>,
			);

			fireEvent.mouseDown(getTab("b"), { button: 0 });

			expect(getTab("b")).toHaveAttribute("aria-selected", "false");
		});

		it("should not submit a surrounding form", async () => {
			const user = userEvent.setup();
			const onSubmit = vi.fn((event: React.FormEvent) =>
				event.preventDefault(),
			);
			render(
				<form onSubmit={onSubmit}>
					<ThreeTabs defaultValue="a" />
				</form>,
			);

			await user.click(getTab("b"));

			expect(onSubmit).not.toHaveBeenCalled();
		});
	});

	describe("panels", () => {
		it("should keep an inactive panel in the DOM, hidden and empty", () => {
			render(<ThreeTabs defaultValue="a" />);

			expect(getPanel("b")).toBeInTheDocument();
			expect(getPanel("b")).not.toBeVisible();
			expect(getPanel("b")).toBeEmptyDOMElement();
		});

		it("should render an inactive panel's children and show it with forceMount", () => {
			render(
				<Tabs defaultValue="a">
					<TabsList>
						<TabsTrigger value="a">a</TabsTrigger>
						<TabsTrigger value="b">b</TabsTrigger>
					</TabsList>
					<TabsContent value="a">Panel a</TabsContent>
					<TabsContent value="b" forceMount>
						Panel b
					</TabsContent>
				</Tabs>,
			);

			expect(getPanel("b")).toBeVisible();
			expect(getPanel("b")).toHaveTextContent("Panel b");
		});

		it("should link each trigger and panel to each other", () => {
			render(<ThreeTabs defaultValue="a" />);

			for (const tab of screen.getAllByRole("tab")) {
				const panel = getPanel(tab.textContent ?? "");
				expect(panel).toHaveAttribute("role", "tabpanel");
				expect(panel).toHaveAttribute("aria-labelledby", tab.id);
			}
		});
	});

	describe("asChild", () => {
		it("should render each part as its child, merging attributes and handlers", async () => {
			const user = userEvent.setup();
			const onClick = vi.fn();
			render(
				<Tabs defaultValue="a" asChild>
					<section data-testid="root">
						<TabsList asChild>
							<nav>
								<TabsTrigger value="a">a</TabsTrigger>
								<TabsTrigger value="b" asChild>
									<a href="#b" onClick={onClick}>
										b
									</a>
								</TabsTrigger>
							</nav>
						</TabsList>
						<TabsContent value="a" asChild>
							<article>Panel a</article>
						</TabsContent>
						<TabsContent value="b" asChild>
							<article>Panel b</article>
						</TabsContent>
					</section>
				</Tabs>,
			);

			expect(screen.getByTestId("root").tagName).toBe("SECTION");
			expect(screen.getByTestId("root")).toHaveAttribute(
				"data-orientation",
				"horizontal",
			);
			expect(screen.getByRole("tablist").tagName).toBe("NAV");
			expect(getTab("b").tagName).toBe("A");
			expect(getPanel("a").tagName).toBe("ARTICLE");

			await user.click(getTab("b"));

			expect(onClick).toHaveBeenCalledOnce();
			expectSelected("b");
		});
	});

	describe("markup", () => {
		it("should render the attributes consumers style and query", () => {
			const view = render(
				<Tabs id="root" defaultValue="a">
					<TabsList>
						<TabsTrigger value="a">a</TabsTrigger>
						<TabsTrigger value="b">b</TabsTrigger>
						<TabsTrigger value="c" disabled>
							c
						</TabsTrigger>
					</TabsList>
					<TabsContent value="a">Panel a</TabsContent>
					<TabsContent value="b" tabIndex={-1}>
						Panel b
					</TabsContent>
					<TabsContent value="c" forceMount>
						Panel c
					</TabsContent>
				</Tabs>,
			);

			expect(normalizeMarkup(view)).toMatchInlineSnapshot(`
				"
				<div data-orientation="horizontal" dir="ltr" id="root">
				<div aria-orientation="horizontal" data-orientation="horizontal" role="tablist" style="outline: none;" tabindex="0">
				<button aria-controls="BASE_ID-content-a" aria-selected="true" data-orientation="horizontal" data-state="active" id="BASE_ID-trigger-a" role="tab" tabindex="-1" type="button">a</button>
				<button aria-controls="BASE_ID-content-b" aria-selected="false" data-orientation="horizontal" data-state="inactive" id="BASE_ID-trigger-b" role="tab" tabindex="-1" type="button">b</button>
				<button aria-controls="BASE_ID-content-c" aria-selected="false" data-disabled="" data-orientation="horizontal" data-state="inactive" disabled="" id="BASE_ID-trigger-c" role="tab" tabindex="-1" type="button">c</button>
				</div>
				<div aria-labelledby="BASE_ID-trigger-a" data-orientation="horizontal" data-state="active" id="BASE_ID-content-a" role="tabpanel" style="animation-duration: 0s;" tabindex="0">Panel a</div>
				<div aria-labelledby="BASE_ID-trigger-b" data-orientation="horizontal" data-state="inactive" hidden="" id="BASE_ID-content-b" role="tabpanel" tabindex="-1">
				</div>
				<div aria-labelledby="BASE_ID-trigger-c" data-orientation="horizontal" data-state="inactive" id="BASE_ID-content-c" role="tabpanel" tabindex="0">Panel c</div>
				</div>
				"
			`);
		});

		it("should render orientation and direction attributes", () => {
			const view = render(
				<Tabs defaultValue="a" orientation="vertical" dir="rtl">
					<TabsList>
						<TabsTrigger value="a">a</TabsTrigger>
					</TabsList>
					<TabsContent value="a">Panel a</TabsContent>
				</Tabs>,
			);

			expect(normalizeMarkup(view)).toMatchInlineSnapshot(`
				"
				<div data-orientation="vertical" dir="rtl">
				<div aria-orientation="vertical" data-orientation="vertical" role="tablist" style="outline: none;" tabindex="0">
				<button aria-controls="BASE_ID-content-a" aria-selected="true" data-orientation="vertical" data-state="active" id="BASE_ID-trigger-a" role="tab" tabindex="-1" type="button">a</button>
				</div>
				<div aria-labelledby="BASE_ID-trigger-a" data-orientation="vertical" data-state="active" id="BASE_ID-content-a" role="tabpanel" style="animation-duration: 0s;" tabindex="0">Panel a</div>
				</div>
				"
			`);
		});
	});
});
