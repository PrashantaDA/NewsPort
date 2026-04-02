import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "motion/react";
import Card from "./Card";
import Loader from "./Loader";

const containerVariants = {
	hidden: {},
	show: {
		transition: { staggerChildren: 0.07 },
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 28 },
	show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const NewsFeed = ({ selectedTopic, isSearch }) => {
	const API_KEY = import.meta.env.VITE_NEWSAPI_KEY;
	const [articles, setArticles] = useState([]);
	const [page, setPage] = useState(1);
	const [totalResults, setTotalResults] = useState(0);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const pageSize = 12;
	const totalPages = Math.min(Math.ceil(totalResults / pageSize), 10); // NewsAPI caps at 100 results

	const fetchArticles = async () => {
		setLoading(true);
		setError(null);
		try {
			const topic = selectedTopic || "general";
			const endpoint = isSearch
				? `https://newsapi.org/v2/everything?q=${encodeURIComponent(topic)}&language=en&sortBy=publishedAt&pageSize=${pageSize}&page=${page}&apiKey=${API_KEY}`
				: `https://newsapi.org/v2/top-headlines?country=us&category=${topic.toLowerCase()}&pageSize=${pageSize}&page=${page}&apiKey=${API_KEY}`;

			const response = await axios.get(endpoint);

			// Filter out removed / null articles
			const clean = (response.data.articles || []).filter(
				(a) => a.title && a.title !== "[Removed]" && a.url
			);
			setArticles(clean);
			setTotalResults(response.data.totalResults || 0);
		} catch (err) {
			console.error("Failed to fetch articles:", err);
			setError("Unable to load articles. Please try again.");
		}
		setLoading(false);
	};

	useEffect(() => {
		fetchArticles();
	}, [selectedTopic, page]);

	useEffect(() => {
		setPage(1);
	}, [selectedTopic]);

	const goToPage = (p) => {
		setPage(p);
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	if (loading) return <Loader />;

	if (error) {
		return (
			<div className="flex flex-col items-center justify-center py-32 gap-4">
				<div className="text-5xl">⚠️</div>
				<p className="text-lg font-semibold" style={{ color: "var(--text-secondary)" }}>{error}</p>
				<button
					onClick={fetchArticles}
					className="px-5 py-2 rounded-lg text-sm font-semibold transition-all"
					style={{ background: "var(--accent-teal)", color: "#0a0f1e" }}
				>
					Retry
				</button>
			</div>
		);
	}

	if (!loading && articles.length === 0) {
		return (
			<div className="flex flex-col items-center justify-center py-32 gap-4">
				<div className="text-6xl">🔍</div>
				<p className="text-xl font-semibold" style={{ color: "var(--text-secondary)" }}>No articles found</p>
				<p className="text-sm" style={{ color: "var(--text-muted)" }}>Try a different topic or search term.</p>
			</div>
		);
	}

	const [heroArticle, ...restArticles] = articles;

	return (
		<div className="container max-w-screen-xl mx-auto px-4 py-8">
			<AnimatePresence mode="wait">
				<motion.div
					key={`${selectedTopic}-${page}`}
					variants={containerVariants}
					initial="hidden"
					animate="show"
				>
					{/* Hero card (first article) */}
					<motion.div variants={itemVariants} className="mb-6">
						<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
							<div className="lg:col-span-2">
								<Card article={heroArticle} isHero={true} />
							</div>
							{/* Second article alongside hero on large screens */}
							{restArticles[0] && (
								<div>
									<Card article={restArticles[0]} />
								</div>
							)}
						</div>
					</motion.div>

					{/* Rest of the grid */}
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{restArticles.slice(1).map((article, idx) => (
							<motion.div key={idx} variants={itemVariants}>
								<Card article={article} />
							</motion.div>
						))}
					</div>
				</motion.div>
			</AnimatePresence>

			{/* Pagination */}
			{totalPages > 1 && (
				<div className="flex justify-center items-center gap-2 mt-12 flex-wrap">
					{/* Prev */}
					<button
						onClick={() => goToPage(Math.max(1, page - 1))}
						disabled={page === 1}
						className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
						style={{
							background: "rgba(255,255,255,0.05)",
							border: "1px solid var(--border-subtle)",
							color: "var(--text-secondary)",
						}}
					>
						<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 11L5 7l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
						Prev
					</button>

					{/* Page numbers */}
					{Array.from({ length: totalPages }).map((_, idx) => {
						const p = idx + 1;
						const isActive = p === page;
						// Show first, last, and surrounding pages
						if (p !== 1 && p !== totalPages && Math.abs(p - page) > 2) {
							if (p === 2 || p === totalPages - 1) {
								return <span key={p} style={{ color: "var(--text-muted)" }}>…</span>;
							}
							return null;
						}
						return (
							<button
								key={p}
								onClick={() => goToPage(p)}
								className="w-9 h-9 rounded-lg text-sm font-semibold transition-all duration-200"
								style={
									isActive
										? {
												background: "linear-gradient(135deg, var(--accent-teal), var(--accent-cyan))",
												color: "#0a0f1e",
												boxShadow: "0 0 12px rgba(0,212,170,0.35)",
										  }
										: {
												background: "rgba(255,255,255,0.05)",
												border: "1px solid var(--border-subtle)",
												color: "var(--text-secondary)",
										  }
								}
							>
								{p}
							</button>
						);
					})}

					{/* Next */}
					<button
						onClick={() => goToPage(Math.min(totalPages, page + 1))}
						disabled={page === totalPages}
						className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
						style={{
							background: "rgba(255,255,255,0.05)",
							border: "1px solid var(--border-subtle)",
							color: "var(--text-secondary)",
						}}
					>
						Next
						<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
					</button>
				</div>
			)}
		</div>
	);
};

export default NewsFeed;
