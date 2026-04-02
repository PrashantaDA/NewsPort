import React, { useRef, useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const topics = [
	{ name: "General",       icon: "🌐" },
	{ name: "Sports",        icon: "⚽" },
	{ name: "Business",      icon: "💼" },
	{ name: "Entertainment", icon: "🎬" },
	{ name: "Science",       icon: "🔬" },
	{ name: "Health",        icon: "❤️" },
	{ name: "Technology",    icon: "💻" },
	{ name: "Politics",      icon: "🏛️" },
	{ name: "World",         icon: "🌍" },
	{ name: "Education",     icon: "📚" },
	{ name: "Travel",        icon: "✈️" },
];

const DraggableNav = () => {
	const scrollRef = useRef(null);
	const [isDragging, setIsDragging] = useState(false);
	const [startX, setStartX] = useState(0);
	const [scrollLeft, setScrollLeft] = useState(0);
	const location = useLocation();

	// Derive active topic from URL
	const activeTopicName = location.pathname.startsWith("/topic/")
		? decodeURIComponent(location.pathname.split("/topic/")[1])
		: "General";

	const startDrag = (e) => {
		setIsDragging(true);
		const pageX = e.touches ? e.touches[0].pageX : e.pageX;
		setStartX(pageX);
		setScrollLeft(scrollRef.current.scrollLeft);
	};

	const onDrag = (e) => {
		if (!isDragging) return;
		e.preventDefault();
		const pageX = e.touches ? e.touches[0].pageX : e.pageX;
		const walk = (pageX - startX) * 1.5;
		scrollRef.current.scrollLeft = scrollLeft - walk;
	};

	const stopDrag = () => setIsDragging(false);

	useEffect(() => {
		const el = scrollRef.current;
		if (el) {
			el.addEventListener("touchmove", onDrag, { passive: false });
			return () => el.removeEventListener("touchmove", onDrag);
		}
	}, [isDragging]);

	return (
		<div className="relative">
			<nav
				ref={scrollRef}
				className={`overflow-x-auto no-scrollbar fade-mask-x cursor-${isDragging ? "grabbing" : "grab"} py-3 px-2 w-full`}
				onMouseDown={startDrag}
				onMouseMove={onDrag}
				onMouseUp={stopDrag}
				onMouseLeave={stopDrag}
				onTouchStart={startDrag}
				onTouchEnd={stopDrag}
				onTouchCancel={stopDrag}
				role="navigation"
				aria-label="News topics"
			>
				<div className="flex w-max space-x-2 px-6">
					{topics.map(({ name, icon }) => {
						const isActive = activeTopicName.toLowerCase() === name.toLowerCase();
						return (
							<Link
								key={name}
								to={name === "General" ? "/" : `/topic/${name}`}
								className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 border"
								style={
									isActive
										? {
												background: "linear-gradient(135deg, rgba(0,212,170,0.18), rgba(6,182,212,0.12))",
												borderColor: "var(--accent-teal)",
												color: "var(--accent-teal)",
												boxShadow: "0 0 12px rgba(0,212,170,0.2)",
										  }
										: {
												background: "rgba(255,255,255,0.04)",
												borderColor: "var(--border-subtle)",
												color: "var(--text-secondary)",
										  }
								}
								onMouseEnter={e => {
									if (!isActive) {
										e.currentTarget.style.borderColor = "rgba(0,212,170,0.4)";
										e.currentTarget.style.color = "var(--text-primary)";
										e.currentTarget.style.background = "rgba(255,255,255,0.07)";
									}
								}}
								onMouseLeave={e => {
									if (!isActive) {
										e.currentTarget.style.borderColor = "var(--border-subtle)";
										e.currentTarget.style.color = "var(--text-secondary)";
										e.currentTarget.style.background = "rgba(255,255,255,0.04)";
									}
								}}
							>
								<span>{icon}</span>
								<span>{name}</span>
							</Link>
						);
					})}
				</div>
			</nav>
		</div>
	);
};

export default DraggableNav;
