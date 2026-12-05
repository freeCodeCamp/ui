import React, {
	useCallback,
	useEffect,
	useId,
	useMemo,
	useRef,
	useState,
} from "react";

import { composeEventHandlers, useComposedRefs } from "./compose";
import { Slot } from "./slot";
import {
	TabsContext,
	TabsListContext,
	useTabsContext,
	useTabsListContext,
	type TriggerItem,
} from "./tabs-context";
import type {
	TabsContentProps,
	TabsDirection,
	TabsListProps,
	TabsOrientation,
	TabsProps,
	TabsTriggerProps,
} from "./types";
import { usePresence } from "./use-presence";

const buttonClassNames =
	"flex-1 block relative px-2.5 py-[5px] text-sm text-foreground-secondary border-none aria-selected:font-bold aria-selected:bg-foreground-quaternary aria-selected:text-background-secondary hover:bg-background-quaternary";

// remove additional border styles after migration
const listClassNames =
	"flex mb-0 pl-0 mt-0 border-b-[1px] border-solid border-foreground-quaternary";

const makeTriggerId = (baseId: string, value: string) =>
	`${baseId}-trigger-${value}`;
const makeContentId = (baseId: string, value: string) =>
	`${baseId}-content-${value}`;

type FocusIntent = "first" | "last" | "prev" | "next";

const KEY_TO_FOCUS_INTENT: Record<string, FocusIntent> = {
	ArrowLeft: "prev",
	ArrowUp: "prev",
	ArrowRight: "next",
	ArrowDown: "next",
	PageUp: "first",
	Home: "first",
	PageDown: "last",
	End: "last",
};

const getFocusIntent = (
	key: string,
	orientation: TabsOrientation,
	dir: TabsDirection,
): FocusIntent | undefined => {
	let directionAwareKey = key;
	if (dir === "rtl" && key === "ArrowLeft") {
		directionAwareKey = "ArrowRight";
	} else if (dir === "rtl" && key === "ArrowRight") {
		directionAwareKey = "ArrowLeft";
	}
	const ignoredKeys =
		orientation === "vertical"
			? ["ArrowLeft", "ArrowRight"]
			: ["ArrowUp", "ArrowDown"];
	if (ignoredKeys.includes(directionAwareKey)) {
		return undefined;
	}
	return KEY_TO_FOCUS_INTENT[directionAwareKey];
};

/** Focuses the first candidate that accepts focus. */
const focusFirst = (candidates: HTMLElement[]) => {
	const previouslyFocused = document.activeElement;
	for (const candidate of candidates) {
		if (candidate === previouslyFocused) {
			return;
		}
		candidate.focus();
		if (document.activeElement !== previouslyFocused) {
			return;
		}
	}
};

const byDocumentPosition = (first: HTMLElement, second: HTMLElement) =>
	first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING
		? -1
		: 1;

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
	(
		{
			value: valueProp,
			defaultValue,
			onValueChange,
			orientation = "horizontal",
			dir = "ltr",
			activationMode = "automatic",
			asChild,
			...props
		},
		ref,
	) => {
		const baseId = useId();
		const [uncontrolledValue, setUncontrolledValue] = useState(
			defaultValue ?? "",
		);
		const isControlled = valueProp !== undefined;
		const value = isControlled ? valueProp : uncontrolledValue;

		const setValue = useCallback(
			(next: string) => {
				if (next === value) {
					return;
				}
				if (!isControlled) {
					setUncontrolledValue(next);
				}
				onValueChange?.(next);
			},
			[value, isControlled, onValueChange],
		);

		const context = useMemo(
			() => ({ baseId, value, setValue, orientation, dir, activationMode }),
			[baseId, value, setValue, orientation, dir, activationMode],
		);

		const Comp = asChild ? Slot : "div";
		return (
			<TabsContext.Provider value={context}>
				<Comp dir={dir} data-orientation={orientation} {...props} ref={ref} />
			</TabsContext.Provider>
		);
	},
);

export const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(
	({ loop = true, asChild, className, ...props }, ref) => {
		const tabs = useTabsContext("TabsList");
		const [tabStop, setTabStop] = useState<string | null>(null);
		const [isTabbingBackOut, setIsTabbingBackOut] = useState(false);
		const [triggerCount, setTriggerCount] = useState(0);
		const triggersRef = useRef(new Set<TriggerItem>());
		const isClickFocusRef = useRef(false);

		const registerTrigger = useCallback((item: TriggerItem) => {
			triggersRef.current.add(item);
			setTriggerCount((count) => count + 1);
			return () => {
				triggersRef.current.delete(item);
				setTriggerCount((count) => count - 1);
			};
		}, []);

		const getTriggers = useCallback(() => {
			const triggers: { value: string; element: HTMLElement }[] = [];
			for (const { value, ref } of triggersRef.current) {
				if (ref.current) {
					triggers.push({ value, element: ref.current });
				}
			}
			return triggers.sort((first, second) =>
				byDocumentPosition(first.element, second.element),
			);
		}, []);

		const onTriggerShiftTab = useCallback(() => setIsTabbingBackOut(true), []);

		const context = useMemo(
			() => ({
				loop,
				tabStop,
				setTabStop,
				onTriggerShiftTab,
				registerTrigger,
				getTriggers,
			}),
			[loop, tabStop, onTriggerShiftTab, registerTrigger, getTriggers],
		);

		// Keyboard focus on the list itself moves to the selected trigger, else
		// the last focused one, else the first enabled one.
		const handleFocus = (event: React.FocusEvent<HTMLDivElement>) => {
			const isKeyboardFocus = !isClickFocusRef.current;
			isClickFocusRef.current = false;
			if (
				event.target !== event.currentTarget ||
				!isKeyboardFocus ||
				isTabbingBackOut
			) {
				return;
			}
			const triggers = getTriggers();
			const candidates = [
				triggers.find((trigger) => trigger.value === tabs.value),
				triggers.find((trigger) => trigger.value === tabStop),
				...triggers,
			]
				.filter((trigger) => trigger !== undefined)
				.map((trigger) => trigger.element);
			focusFirst(candidates);
		};

		const Comp = asChild ? Slot : "div";
		return (
			<TabsListContext.Provider value={context}>
				<Comp
					role="tablist"
					aria-orientation={tabs.orientation}
					tabIndex={isTabbingBackOut || triggerCount === 0 ? -1 : 0}
					data-orientation={tabs.orientation}
					{...props}
					className={[listClassNames, className].join(" ")}
					ref={ref}
					style={{ outline: "none", ...props.style }}
					onMouseDown={composeEventHandlers(props.onMouseDown, () => {
						isClickFocusRef.current = true;
					})}
					onFocus={composeEventHandlers(props.onFocus, handleFocus)}
					onBlur={composeEventHandlers(props.onBlur, () =>
						setIsTabbingBackOut(false),
					)}
				/>
			</TabsListContext.Provider>
		);
	},
);

export const TabsTrigger = React.forwardRef<
	HTMLButtonElement,
	TabsTriggerProps
>(({ value, disabled = false, asChild, className, ...props }, ref) => {
	const tabs = useTabsContext("TabsTrigger");
	const list = useTabsListContext("TabsTrigger");
	const elementRef = useRef<HTMLButtonElement>(null);
	const composedRef = useComposedRefs(ref, elementRef);
	const isSelected = value === tabs.value;
	const isAutomatic = tabs.activationMode === "automatic";
	const { registerTrigger } = list;

	useEffect(() => {
		if (disabled) {
			return;
		}
		return registerTrigger({ value, ref: elementRef });
	}, [disabled, value, registerTrigger]);

	const handleMouseDown = (event: React.MouseEvent<HTMLButtonElement>) => {
		if (disabled || event.button !== 0 || event.ctrlKey) {
			event.preventDefault();
			return;
		}
		const element = event.currentTarget;
		const wasFocused = element === document.activeElement;
		element.focus();
		list.setTabStop(value);
		// In automatic mode, focusing the trigger has already selected it.
		if (wasFocused || !isAutomatic) {
			tabs.setValue(value);
		}
	};

	const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
		const isOwnEvent = event.target === event.currentTarget;
		if (!disabled && isOwnEvent && [" ", "Enter"].includes(event.key)) {
			tabs.setValue(value);
		}
		if (event.key === "Tab" && event.shiftKey) {
			list.onTriggerShiftTab();
			return;
		}
		if (!isOwnEvent) {
			return;
		}
		const intent = getFocusIntent(event.key, tabs.orientation, tabs.dir);
		if (
			!intent ||
			event.metaKey ||
			event.ctrlKey ||
			event.altKey ||
			event.shiftKey
		) {
			return;
		}
		event.preventDefault();
		let candidates = list.getTriggers().map(({ element }) => element);
		if (intent === "last" || intent === "prev") {
			candidates.reverse();
		}
		if (intent === "prev" || intent === "next") {
			const start = candidates.indexOf(event.currentTarget) + 1;
			candidates = list.loop
				? [...candidates.slice(start), ...candidates.slice(0, start)]
				: candidates.slice(start);
		}
		focusFirst(candidates);
	};

	const handleFocus = () => {
		if (!isSelected && !disabled && isAutomatic) {
			tabs.setValue(value);
		}
		list.setTabStop(value);
	};

	const Comp = asChild ? Slot : "button";
	return (
		<Comp
			type="button"
			role="tab"
			aria-selected={isSelected}
			aria-controls={makeContentId(tabs.baseId, value)}
			data-state={isSelected ? "active" : "inactive"}
			data-disabled={disabled ? "" : undefined}
			disabled={disabled}
			id={makeTriggerId(tabs.baseId, value)}
			tabIndex={list.tabStop === value ? 0 : -1}
			data-orientation={tabs.orientation}
			{...props}
			className={[buttonClassNames, className].join(" ")}
			ref={composedRef}
			onMouseDown={composeEventHandlers(props.onMouseDown, handleMouseDown)}
			onKeyDown={composeEventHandlers(props.onKeyDown, handleKeyDown)}
			onFocus={composeEventHandlers(props.onFocus, handleFocus)}
		/>
	);
});

export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
	({ value, forceMount, asChild, children, ...props }, ref) => {
		const tabs = useTabsContext("TabsContent");
		const isSelected = value === tabs.value;
		const { isPresent, ref: presenceRef } = usePresence<HTMLDivElement>(
			forceMount || isSelected,
		);
		const composedRef = useComposedRefs(ref, presenceRef);

		// A panel that is selected on mount skips its CSS animation, so the
		// initial render does not animate in.
		const isMountAnimationPreventedRef = useRef(isSelected);
		useEffect(() => {
			const frame = requestAnimationFrame(() => {
				isMountAnimationPreventedRef.current = false;
			});
			return () => cancelAnimationFrame(frame);
		}, []);

		const Comp = asChild ? Slot : "div";
		return (
			<Comp
				data-state={isSelected ? "active" : "inactive"}
				data-orientation={tabs.orientation}
				role="tabpanel"
				aria-labelledby={makeTriggerId(tabs.baseId, value)}
				hidden={!isPresent}
				id={makeContentId(tabs.baseId, value)}
				tabIndex={0}
				{...props}
				ref={composedRef}
				style={{
					...props.style,
					animationDuration: isMountAnimationPreventedRef.current
						? "0s"
						: undefined,
				}}
			>
				{isPresent && children}
			</Comp>
		);
	},
);

Tabs.displayName = "Tabs";
TabsList.displayName = "TabsList";
TabsTrigger.displayName = "TabsTrigger";
TabsContent.displayName = "TabsContent";
