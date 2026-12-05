import React, { useState } from "react";
import preview from "#.storybook/preview";
import { Tabs, TabsList, TabsTrigger, TabsContent } from ".";

const meta = preview.meta({
	title: "Components/Tabs",
	component: Tabs,
	tags: ["autodocs"],
});

export const Default = meta.story({
	render: (args) => {
		return (
			<Tabs {...args}>
				<TabsList>
					<TabsTrigger value="code">Code</TabsTrigger>
					<TabsTrigger value="tests">Tests</TabsTrigger>
				</TabsList>
				<TabsContent value="code">
					<code>here is a code element.</code>
				</TabsContent>
				<TabsContent value="tests">Here is the test for the code.</TabsContent>
			</Tabs>
		);
	},

	args: {
		id: "uncontrolled-tab-example",
		defaultValue: "code",
		onSelect: () => {
			console.log("onSelect");
		},
	},
});

export const Controlled = meta.story({
	render: () => {
		const ControlledTabs = () => {
			const [value, setValue] = useState("10");
			return (
				<>
					<p>Selected amount: {value}</p>
					<Tabs value={value} onValueChange={setValue}>
						<TabsList>
							<TabsTrigger value="5">$5</TabsTrigger>
							<TabsTrigger value="10">$10</TabsTrigger>
							<TabsTrigger value="20">$20</TabsTrigger>
						</TabsList>
						<TabsContent value="5">Five dollars a month.</TabsContent>
						<TabsContent value="10">Ten dollars a month.</TabsContent>
						<TabsContent value="20">Twenty dollars a month.</TabsContent>
					</Tabs>
				</>
			);
		};
		return <ControlledTabs />;
	},
});

export const RightToLeft = meta.story({
	render: (args) => (
		<Tabs {...args}>
			<TabsList>
				<TabsTrigger value="code">الكود</TabsTrigger>
				<TabsTrigger value="tests">الاختبارات</TabsTrigger>
				<TabsTrigger value="console">وحدة التحكم</TabsTrigger>
			</TabsList>
			<TabsContent value="code">محتوى الكود.</TabsContent>
			<TabsContent value="tests">محتوى الاختبارات.</TabsContent>
			<TabsContent value="console">محتوى وحدة التحكم.</TabsContent>
		</Tabs>
	),
	args: {
		dir: "rtl",
		defaultValue: "code",
	},
});

// A panel whose own CSS animates it out stays visible until the animation
// ends. Switch tabs to check the outgoing panel fades before it hides.
export const ExitAnimation = meta.story({
	render: (args) => (
		<>
			<style>
				{`
					@keyframes tabs-story-fade-out {
						from { opacity: 1; }
						to { opacity: 0; }
					}
					.tabs-story-panel[data-state="inactive"] {
						animation: tabs-story-fade-out 600ms ease-out;
					}
				`}
			</style>
			<Tabs {...args}>
				<TabsList>
					<TabsTrigger value="code">Code</TabsTrigger>
					<TabsTrigger value="tests">Tests</TabsTrigger>
				</TabsList>
				<TabsContent className="tabs-story-panel" value="code">
					Code panel, fading out when deselected.
				</TabsContent>
				<TabsContent className="tabs-story-panel" value="tests">
					Tests panel, fading out when deselected.
				</TabsContent>
			</Tabs>
		</>
	),
	args: {
		defaultValue: "code",
	},
});

export default meta;
