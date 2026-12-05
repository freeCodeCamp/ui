import React, { useCallback } from "react";

/**
 * Runs the consumer's handler first, then ours, unless the consumer called
 * `preventDefault()`.
 */
export const composeEventHandlers =
	<E extends React.SyntheticEvent>(
		consumerHandler: ((event: E) => void) | undefined,
		ownHandler: (event: E) => void,
	) =>
	(event: E) => {
		consumerHandler?.(event);
		if (!event.defaultPrevented) {
			ownHandler(event);
		}
	};

type PossibleRef<T> = React.Ref<T> | undefined;

const setRef = <T>(ref: PossibleRef<T>, value: T | null) => {
	if (typeof ref === "function") {
		ref(value);
	} else if (ref) {
		(ref as React.MutableRefObject<T | null>).current = value;
	}
};

export const useComposedRefs = <T>(
	first: PossibleRef<T>,
	second: PossibleRef<T>,
) =>
	useCallback(
		(node: T | null) => {
			setRef(first, node);
			setRef(second, node);
		},
		[first, second],
	);
