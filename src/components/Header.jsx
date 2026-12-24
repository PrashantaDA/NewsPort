import { motion } from "motion/react";
import useScrollCollapse from "../hooks/useScrollCollapse";

import Search from "./Search";
import DraggableNav from "./DraggableNav";
import TopNav from "./TopNav";

const Header = ({ onSelectTopic, onSearch }) => {
	const { isCollapsed, scrolled } = useScrollCollapse();

	return (
		<motion.header
			className="sticky top-0 z-50"
			initial={{ opacity: 0, y: -40 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5, ease: "easeOut" }}
			style={{
				background: "var(--bg-glass)",
				backdropFilter: "blur(20px) saturate(180%)",
				WebkitBackdropFilter: "blur(20px) saturate(180%)",
				borderBottom: "1px solid var(--border-subtle)",
				boxShadow: scrolled ? "0 4px 32px rgba(0,0,0,0.4)" : "none",
				transition: "box-shadow 0.3s ease",
			}}
		>
			{/* Accent bar top */}
			<div
				className="w-full h-0.5"
				style={{ background: "linear-gradient(90deg, var(--accent-teal), var(--accent-cyan), #818cf8, var(--accent-pink))" }}
			/>

			{/* Wordmark + time + location */}
			<TopNav isCollapsed={isCollapsed} />

			{/* Bottom Nav & Search – collapses on scroll */}
			<motion.div
				initial={{ height: "auto", opacity: 1 }}
				animate={isCollapsed ? { height: 0, opacity: 0 } : { height: "auto", opacity: 1 }}
				transition={{ duration: 0.35, ease: "easeInOut" }}
				className="overflow-hidden"
			>
				{/* Divider */}
				<div className="w-full" style={{ borderTop: "1px solid var(--border-subtle)" }} />

				{/* Topic chips nav */}
				<div className="container max-w-screen-xl mx-auto">
					<DraggableNav onSelectTopic={onSelectTopic} />
				</div>

				{/* Divider */}
				<div className="w-full" style={{ borderTop: "1px solid var(--border-subtle)" }} />

				{/* Search */}
				<div className="container max-w-screen-xl mx-auto py-3 flex justify-center">
					<Search onSearch={onSearch} onClear={() => onSelectTopic("general")} />
				</div>
			</motion.div>
		</motion.header>
	);
};

export default Header;
