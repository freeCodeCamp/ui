import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

// React 18 warns when `useLayoutEffect` runs during server rendering.
const useIsomorphicLayoutEffect =
	typeof document === "undefined" ? useEffect : useLayoutEffect;

const getAnimationName = (styles: CSSStyleDeclaration) =>
	styles.animationName || "none";

/**
 * Tracks whether a panel is shown. When `present` turns false and the panel's
 * own CSS starts an exit animation, the panel stays shown until that
 * animation ends.
 */
export const usePresence = <T extends HTMLElement>(present: boolean) => {
	const nodeRef = useRef<T | null>(null);
	const presentAnimationRef = useRef("none");
	const [previousPresent, setPreviousPresent] = useState(present);
	// True from the render where `present` turns false until the exit
	// animation ends, or until the layout effect finds there is none.
	const [isExiting, setIsExiting] = useState(false);

	if (present !== previousPresent) {
		setPreviousPresent(present);
		setIsExiting(!present);
	}

	useIsomorphicLayoutEffect(() => {
		if (present && nodeRef.current) {
			presentAnimationRef.current = getAnimationName(
				getComputedStyle(nodeRef.current),
			);
		}
	}, [present]);

	useIsomorphicLayoutEffect(() => {
		const node = nodeRef.current;
		if (!isExiting) {
			return;
		}
		const styles = node ? getComputedStyle(node) : null;
		const exitAnimation = styles ? getAnimationName(styles) : "none";
		if (
			!node ||
			exitAnimation === "none" ||
			styles?.display === "none" ||
			exitAnimation === presentAnimationRef.current
		) {
			// The committed styles decide whether an exit animation runs, so this
			// can only be known after the DOM updates, before the browser paints.
			setIsExiting(false);
			return;
		}

		const handleAnimationEnd = (event: AnimationEvent) => {
			if (
				event.target === node &&
				exitAnimation.split(", ").includes(event.animationName)
			) {
				// Hide the panel in the same task, so the browser never paints it
				// in its unanimated style after the animation ends.
				flushSync(() => setIsExiting(false));
			}
		};
		node.addEventListener("animationend", handleAnimationEnd);
		node.addEventListener("animationcancel", handleAnimationEnd);
		return () => {
			node.removeEventListener("animationend", handleAnimationEnd);
			node.removeEventListener("animationcancel", handleAnimationEnd);
		};
	}, [isExiting]);

	return { isPresent: present || isExiting, ref: nodeRef };
};
