import { useState } from "react";

const Search = ({ onSearch, onClear }) => {
	const [query, setQuery] = useState("");
	const [focused, setFocused] = useState(false);

	const handleSearch = (e) => {
		e.preventDefault();
		if (query.trim()) onSearch(query.trim());
	};

	const handleClear = () => {
		setQuery("");
		onClear ? onClear() : onSearch("general");
	};

	return (
		<form
			onSubmit={handleSearch}
			className="w-full max-w-2xl flex items-center gap-2 px-6"
		>
			<div
				className="flex items-center gap-3 flex-1 px-4 py-2.5 rounded-xl transition-all duration-300"
				style={{
					background: "rgba(255,255,255,0.05)",
					border: `1px solid ${focused ? "var(--accent-teal)" : "var(--border-subtle)"}`,
					boxShadow: focused ? "0 0 0 3px rgba(0,212,170,0.12)" : "none",
				}}
			>
				{/* Search Icon */}
				<svg
					className="flex-shrink-0"
					width="16" height="16" viewBox="0 0 24 24" fill="none"
					style={{ color: focused ? "var(--accent-teal)" : "var(--text-muted)", transition: "color 0.2s" }}
				>
					<circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
					<path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
				</svg>

				<input
					type="text"
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					onFocus={() => setFocused(true)}
					onBlur={() => setFocused(false)}
					placeholder="Search any topic, keyword, or story…"
					className="flex-1 bg-transparent outline-none text-sm"
					style={{
						color: "var(--text-primary)",
						"::placeholder": { color: "var(--text-muted)" },
					}}
				/>

				{/* Clear button */}
				{query && (
					<button
						type="button"
						onClick={handleClear}
						className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center transition-colors duration-150"
						style={{ background: "rgba(255,255,255,0.12)", color: "var(--text-secondary)" }}
					>
						<svg width="10" height="10" viewBox="0 0 10 10" fill="none">
							<path d="M1.5 1.5 8.5 8.5M8.5 1.5 1.5 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
						</svg>
					</button>
				)}
			</div>

			<button
				type="submit"
				className="px-5 py-2.5 rounded-xl text-sm font-semibold flex-shrink-0 transition-all duration-200"
				style={{
					background: "linear-gradient(135deg, var(--accent-teal), var(--accent-cyan))",
					color: "#0a0f1e",
					letterSpacing: "0.02em",
				}}
				onMouseOver={e => e.currentTarget.style.opacity = "0.88"}
				onMouseOut={e => e.currentTarget.style.opacity = "1"}
			>
				Search
			</button>
		</form>
	);
};

export default Search;
