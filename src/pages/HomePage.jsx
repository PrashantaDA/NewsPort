import { useState } from "react";
import NewsFeed from "../components/NewsFeed";
import Header from "../components/Header";
import { motion } from "motion/react";

const HomePage = () => {
	const [selectedTopic, setSelectedTopic] = useState("general");
	const [isSearch, setIsSearch] = useState(false);

	const handleSearch = (query) => {
		setSelectedTopic(query);
		setIsSearch(true);
	};

	const handleSelectTopic = (topic) => {
		setSelectedTopic(topic);
		setIsSearch(false);
	};

	const displayTitle = isSearch
		? `Results for "${selectedTopic}"`
		: selectedTopic === "general"
		? "Top Headlines"
		: `${selectedTopic} News`;

	return (
		<div style={{ minHeight: "100vh", background: "var(--bg-primary)" }}>
			<Header onSearch={handleSearch} onSelectTopic={handleSelectTopic} />

			{/* Section title */}
			<div className="container max-w-screen-xl mx-auto px-4 pt-10 pb-2">
				<motion.div
					key={displayTitle}
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.4, ease: "easeOut" }}
					className="flex items-center gap-4"
				>
					<h1 className="font-display text-3xl md:text-4xl font-bold gradient-text">
						{displayTitle}
					</h1>
					{!isSearch && (
						<span
							className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
							style={{
								background: "rgba(0,212,170,0.12)",
								border: "1px solid rgba(0,212,170,0.25)",
								color: "var(--accent-teal)",
							}}
						>
							LIVE
						</span>
					)}
				</motion.div>

				{/* Divider */}
				<div
					className="mt-3 h-px w-full"
					style={{ background: "linear-gradient(90deg, var(--accent-teal), transparent)" }}
				/>
			</div>

			<NewsFeed selectedTopic={selectedTopic} isSearch={isSearch} />
		</div>
	);
};

export default HomePage;
