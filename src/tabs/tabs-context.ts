import React, { createContext, useContext } from "react";

import type {
	TabsActivationMode,
	TabsDirection,
	TabsOrientation,
} from "./types";

interface TabsContextValue {
	baseId: string;
	value: string;
	setValue: (value: string) => void;
	orientation: TabsOrientation;
	dir: TabsDirection;
	activationMode: TabsActivationMode;
}

export interface TriggerItem {
	value: string;
	ref: React.RefObject<HTMLElement | null>;
}

interface TabsListContextValue {
	loop: boolean;
	/** The value of the trigger that holds the list's tab stop, or `null` before any trigger is focused. */
	tabStop: string | null;
	setTabStop: (value: string) => void;
	onTriggerShiftTab: () => void;
	/** Adds an enabled trigger to the list and returns the function that removes it. */
	registerTrigger: (item: TriggerItem) => () => void;
	/** The enabled triggers' elements, in DOM order. */
	getTriggers: () => { value: string; element: HTMLElement }[];
}

export const TabsContext = createContext<TabsContextValue | null>(null);
export const TabsListContext = createContext<TabsListContextValue | null>(null);

export const useTabsContext = (componentName: string) => {
	const context = useContext(TabsContext);
	if (!context) {
		throw new Error(`\`${componentName}\` must be used within \`Tabs\``);
	}
	return context;
};

export const useTabsListContext = (componentName: string) => {
	const context = useContext(TabsListContext);
	if (!context) {
		throw new Error(`\`${componentName}\` must be used within \`TabsList\``);
	}
	return context;
};
