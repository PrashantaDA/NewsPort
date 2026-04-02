import React, { useState } from "react";
import { motion } from "motion/react";

const Card = ({ article, isHero = false }) => {
	const { title, urlToImage, url, source, publishedAt, description } = article;
	const [imgError, setImgError] = useState(false);

	if (!title || title === "[Removed]") return null;

	const formattedDate = publishedAt
		? new Date(publishedAt).toLocaleDateString("en-US", {
				month: "short",
				day: "numeric",
				year: "numeric",
		  })
		: "";

	const imageUrl = urlToImage && !imgError ? urlToImage : null;

	return (
		<motion.article
			whileHover={{ y: -2, boxShadow: "0 12px 36px rgba(0,0,0,0.35)" }}
			transition={{ duration: 0.2, ease: "easeOut" }}
			className="overflow-hidden flex flex-col h-full group"
			style={{
				minHeight: isHero ? "400px" : "320px",
				borderRadius: "14px",
				background: "rgba(18, 27, 48, 0.85)",
				border: "1px solid rgba(255,255,255,0.07)",
				boxShadow: "0 2px 16px rgba(0,0,0,0.25)",
				backdropFilter: "blur(12px)",
				WebkitBackdropFilter: "blur(12px)",
				transition: "box-shadow 0.2s ease, transform 0.2s ease",
			}}
		>
			{/* Image */}
			<div
				className="relative overflow-hidden flex-shrink-0"
				style={{ height: isHero ? "220px" : "180px" }}
			>
				{imageUrl ? (
					<img
						src={imageUrl}
						alt={title}
						onError={() => setImgError(true)}
						loading="lazy"
						className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
					/>
				) : (
					<div
						className="w-full h-full flex items-center justify-center"
						style={{ background: "rgba(255,255,255,0.025)" }}
					>
						<svg
							width="36"
							height="36"
							viewBox="0 0 24 24"
							fill="none"
							style={{ color: "rgba(255,255,255,0.08)" }}
						>
							<rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
							<circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" strokeWidth="1.5" />
							<path d="M21 15l-5-5L5 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
						</svg>
					</div>
				)}

				{/* Soft gradient overlay */}
				{imageUrl && (
					<div
						className="absolute inset-0"
						style={{
							background:
								"linear-gradient(to top, rgba(18,27,48,0.75) 0%, rgba(18,27,48,0.1) 50%, transparent 100%)",
						}}
					/>
				)}

				{/* Source badge — muted pill */}
				{source?.name && (
					<span
						className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-xs font-medium"
						style={{
							background: "rgba(0,0,0,0.45)",
							border: "1px solid rgba(255,255,255,0.14)",
							color: "rgba(255,255,255,0.75)",
							backdropFilter: "blur(8px)",
							letterSpacing: "0.02em",
						}}
					>
						{source.name}
					</span>
				)}
			</div>

			{/* Content */}
			<div className="p-5 flex flex-col flex-grow gap-2.5">
				<h2
					className={`font-display font-bold leading-snug line-clamp-2 ${isHero ? "text-xl" : "text-base"}`}
					style={{ color: "#e2e8f0", letterSpacing: "-0.01em" }}
				>
					{title}
				</h2>

				{description && (
					<p
						className="text-sm line-clamp-2 flex-grow"
						style={{ color: "#7d90ab", lineHeight: 1.7 }}
					>
						{description}
					</p>
				)}

				{/* Footer */}
				<div
					className="flex items-center justify-between mt-auto pt-3"
					style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
				>
					<span className="text-xs" style={{ color: "#4e6077", fontVariantNumeric: "tabular-nums" }}>
						{formattedDate}
					</span>

					<a
						href={url}
						target="_blank"
						rel="noopener noreferrer"
						className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-200"
						style={{
							background: "rgba(99, 179, 237, 0.1)",
							border: "1px solid rgba(99, 179, 237, 0.2)",
							color: "#93c5fd",
						}}
						onMouseEnter={(e) => {
							e.currentTarget.style.background = "rgba(99, 179, 237, 0.18)";
							e.currentTarget.style.borderColor = "rgba(99, 179, 237, 0.38)";
							e.currentTarget.style.color = "#bfdbfe";
						}}
						onMouseLeave={(e) => {
							e.currentTarget.style.background = "rgba(99, 179, 237, 0.1)";
							e.currentTarget.style.borderColor = "rgba(99, 179, 237, 0.2)";
							e.currentTarget.style.color = "#93c5fd";
						}}
					>
						Read more
						<svg width="10" height="10" viewBox="0 0 10 10" fill="none">
							<path
								d="M1.5 8.5 8.5 1.5M8.5 1.5H3.5M8.5 1.5V6.5"
								stroke="currentColor"
								strokeWidth="1.5"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
					</a>
				</div>
			</div>
		</motion.article>
	);
};

export default Card;
