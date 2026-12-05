import React from "react";

import { useComposedRefs } from "./compose";

type AnyProps = Record<string, unknown>;
type Handler = (...args: unknown[]) => unknown;

const joinIds = (...values: unknown[]) => {
	const ids = new Set<string>();
	for (const value of values) {
		if (typeof value === "string") {
			value
				.split(/\s+/)
				.filter(Boolean)
				.forEach((id) => ids.add(id));
		}
	}
	return ids.size > 0 ? [...ids].join(" ") : undefined;
};

/**
 * The child's props win, except handlers (child first, then the slot's),
 * `className` (joined), `style` (merged), and `aria-describedby` (joined).
 */
const mergeProps = (slotProps: AnyProps, childProps: AnyProps) => {
	const overrides: AnyProps = { ...childProps };
	for (const name of Object.keys(childProps)) {
		const slotValue = slotProps[name];
		const childValue = childProps[name];
		if (/^on[A-Z]/.test(name)) {
			if (typeof slotValue === "function" && typeof childValue === "function") {
				overrides[name] = (...args: unknown[]) => {
					const result = (childValue as Handler)(...args);
					(slotValue as Handler)(...args);
					return result;
				};
			} else if (slotValue) {
				overrides[name] = slotValue;
			}
		} else if (name === "style") {
			overrides[name] = {
				...(slotValue as React.CSSProperties),
				...(childValue as React.CSSProperties),
			};
		} else if (name === "className") {
			overrides[name] = [slotValue, childValue].filter(Boolean).join(" ");
		} else if (name === "aria-describedby") {
			overrides[name] = joinIds(childValue, slotValue);
		}
	}
	return { ...slotProps, ...overrides };
};

// React 19 reads an element's ref from `props.ref` and warns on `element.ref`.
// React 18 does the opposite.
const getElementRef = (element: React.ReactElement) => {
	const propsRefGetter = Object.getOwnPropertyDescriptor(element.props, "ref")
		?.get as { isReactWarning?: boolean } | undefined;
	if (propsRefGetter?.isReactWarning) {
		return (element as unknown as { ref: React.Ref<HTMLElement> }).ref;
	}
	const elementRefGetter = Object.getOwnPropertyDescriptor(element, "ref")
		?.get as { isReactWarning?: boolean } | undefined;
	if (elementRefGetter?.isReactWarning) {
		return (element.props as { ref?: React.Ref<HTMLElement> }).ref;
	}
	return (
		(element.props as { ref?: React.Ref<HTMLElement> }).ref ??
		(element as unknown as { ref?: React.Ref<HTMLElement> }).ref
	);
};

type SlotProps = AnyProps & { children?: React.ReactNode };

/** Renders its single child element with the slot's props merged onto it, for `asChild`. */
export const Slot = React.forwardRef<HTMLElement, SlotProps>(
	({ children, ...slotProps }, forwardedRef) => {
		const isElement = React.isValidElement<AnyProps>(children);
		const composedRef = useComposedRefs(
			forwardedRef,
			isElement ? getElementRef(children) : undefined,
		);
		if (!isElement) {
			if (children || children === 0) {
				throw new Error(
					"`asChild` expects a single React element as its child.",
				);
			}
			// A panel passes no children while it is inactive.
			return null;
		}
		return React.cloneElement(children, {
			...mergeProps(slotProps, children.props),
			ref: composedRef,
		});
	},
);

Slot.displayName = "Slot";
