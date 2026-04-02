import { useEffect, useRef, useState } from "react";

/**
 * Tracks scroll position to drive a "collapsed" header state.
 * Uses a ref mirror of isCollapsed to keep the effect dependency array
 * empty — meaning the listener is registered ONCE and never torn down
 * mid-scroll, which eliminates header flicker.
 */
const useScrollCollapse = (collapseAt = 250, expandAt = 20) => {
	const [isCollapsed, setIsCollapsed] = useState(false);
	const [scrolled, setScrolled] = useState(false);

	// Ref mirrors so the rAF callback always sees the latest value
	// without causing the effect to re-run.
	const isCollapsedRef = useRef(false);
	const lastScrollY = useRef(0);
	const ticking = useRef(false);

	useEffect(() => {
		const handleScroll = () => {
			if (ticking.current) return;
			ticking.current = true;

			window.requestAnimationFrame(() => {
				// Read the scroll position fresh inside rAF (not stale from closure)
				const currentScrollY = window.scrollY;

				setScrolled(currentScrollY > 10);

				if (!isCollapsedRef.current && currentScrollY > collapseAt && currentScrollY > lastScrollY.current) {
					isCollapsedRef.current = true;
					setIsCollapsed(true);
				} else if (isCollapsedRef.current && currentScrollY < expandAt) {
					isCollapsedRef.current = false;
					setIsCollapsed(false);
				}

				lastScrollY.current = currentScrollY;
				ticking.current = false;
			});
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []); // ← intentionally empty: listener is added once, never torn down

	return { isCollapsed, scrolled };
};

export default useScrollCollapse;
