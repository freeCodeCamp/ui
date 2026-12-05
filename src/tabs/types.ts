import type React from "react";

export type TabsOrientation = "horizontal" | "vertical";
export type TabsDirection = "ltr" | "rtl";
export type TabsActivationMode = "automatic" | "manual";

interface AsChildProp {
	/** Render the single child element instead of the component's own element, merging props onto it. */
	asChild?: boolean;
}

type DivProps = AsChildProp & React.ComponentPropsWithoutRef<"div">;

export interface TabsProps extends DivProps {
	/** The value of the selected tab, if controlled. */
	value?: string | undefined;
	/** The value of the tab to select by default, if uncontrolled. */
	defaultValue?: string | undefined;
	// Method syntax keeps the parameter bivariant, so a handler typed for a
	// union of string literals is accepted.
	/** Called when a new tab is selected. */
	onValueChange?(value: string): void;
	/**
	 * Which arrow keys move between tabs: Left and Right when horizontal, Up and Down when vertical.
	 * @defaultValue "horizontal"
	 */
	orientation?: TabsOrientation | undefined;
	/** Reading direction. Left and Right arrow keys swap when "rtl". */
	dir?: TabsDirection | undefined;
	/**
	 * "automatic" selects a tab when it receives focus. "manual" selects it on Enter or Space.
	 * @defaultValue "automatic"
	 */
	activationMode?: TabsActivationMode | undefined;
}

export interface TabsListProps extends DivProps {
	/**
	 * Whether arrow keys wrap from the last tab to the first, and back.
	 * @defaultValue true
	 */
	loop?: boolean | undefined;
}

export interface TabsTriggerProps
	extends AsChildProp, React.ComponentPropsWithoutRef<"button"> {
	value: string;
}

export interface TabsContentProps extends DivProps {
	value: string;
	/** Render the panel's children while it is inactive, and keep it visible. */
	forceMount?: true | undefined;
}
