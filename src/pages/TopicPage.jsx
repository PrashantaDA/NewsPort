import React from "react";
import { useParams, Link } from "react-router-dom";
import NewsFeed from "../components/NewsFeed";
import TopNav from "../components/TopNav";
import DraggableNav from "../components/DraggableNav";
import { motion } from "motion/react";
import useScrollCollapse from "../hooks/useScrollCollapse";

const topicEmojis = {
	Sports:        "⚽",
	Business:      "💼",
	Entertainment: "🎬",
	Science:       "🔬",
	Health:        "❤️",
	Technology:    "💻",
	Politics:      "🏛️",
	World:         "🌍",
	Education:     "📚",
	Travel:        "✈️",
	General:       "🌐",
};

const TopicPage = () => {
	const { name } = useParams();
	const emoji = topicEmojis[name] || "📰";

	const { isCollapsed, scrolled } = useScrollCollapse();

	return (
		<div style={{ minHeight: "100vh", background: "var(--bg-primary)" }}>
			{/* Reusable sticky header */}
			<header
				className="sticky top-0 z-50"
				style={{
					background: "var(--bg-glass)",
					backdropFilter: "blur(20px) saturate(180%)",
					WebkitBackdropFilter: "blur(20px) saturate(180%)",
					borderBottom: "1px solid var(--border-subtle)",
					boxShadow: scrolled ? "0 4px 32px rgba(0,0,0,0.4)" : "none",
					transition: "box-shadow 0.3s ease",
				}}
			>
				{/* Rainbow accent bar */}
				<div
					className="w-full h-0.5"
					style={{ background: "linear-gradient(90deg, var(--accent-teal), var(--accent-cyan), #818cf8, var(--accent-pink))" }}
				/>
				<TopNav isCollapsed={isCollapsed} />
				<div className="w-full" style={{ borderTop: "1px solid var(--border-subtle)" }} />
				<div className="container max-w-screen-xl mx-auto">
					<DraggableNav />
				</div>
			</header>

			{/* Topic hero banner */}
			<div className="container max-w-screen-xl mx-auto px-4 pt-10 pb-2">
				{/* Breadcrumb */}
				<div className="flex items-center gap-2 mb-6 text-sm" style={{ color: "var(--text-muted)" }}>
					<Link
						to="/"
						className="hover:underline transition-colors"
						style={{ color: "var(--text-secondary)" }}
						onMouseEnter={e => e.currentTarget.style.color = "var(--accent-teal)"}
						onMouseLeave={e => e.currentTarget.style.color = "var(--text-secondary)"}
					>
						Home
					</Link>
					<svg width="12" height="12" viewBox="0 0 12 12" fill="none">
						<path d="M4.5 2.5 7.5 6l-3 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
					</svg>
					<span style={{ color: "var(--accent-teal)" }}>{name}</span>
				</div>

				{/* Title */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, ease: "easeOut" }}
					className="flex items-center gap-4"
				>
					<span className="text-5xl">{emoji}</span>
					<div>
						<h1 className="font-display text-4xl md:text-5xl font-bold gradient-text leading-tight">
							{name} News
						</h1>
						<p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
							Latest stories and breaking news
						</p>
					</div>
				</motion.div>

				{/* Gradient divider */}
				<div
					className="mt-4 h-px w-full"
					style={{ background: "linear-gradient(90deg, var(--accent-teal), var(--accent-cyan), transparent)" }}
				/>
			</div>

			<NewsFeed selectedTopic={name} isSearch={true} />
		</div>
	);
};

export default TopicPage;
