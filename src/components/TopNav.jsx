import { Link } from "react-router-dom";
import DateTimeDisplay from "./DateTimeDisplay";
import LocationDisplay from "./LocationDisplay";
import { motion } from "motion/react";

const TopNav = ({ isCollapsed = false }) => {
	return (
		<div
			className="container max-w-screen-xl mx-auto px-6 flex justify-between items-center"
			style={{
				paddingTop: isCollapsed ? "10px" : "18px",
				paddingBottom: isCollapsed ? "10px" : "18px",
				transition: "padding 0.35s ease",
			}}
		>
			{/* Left – Date & Time */}
			<motion.div
				animate={{ opacity: isCollapsed ? 0.6 : 1, scale: isCollapsed ? 0.88 : 1 }}
				transition={{ duration: 0.3 }}
				className="hidden sm:block"
			>
				<DateTimeDisplay />
			</motion.div>

			{/* Center – Wordmark */}
			<Link to="/" className="flex flex-col items-center gap-0.5 select-none">
				<motion.div
					animate={{ scale: isCollapsed ? 0.78 : 1 }}
					transition={{ duration: 0.35, ease: "easeInOut" }}
				>
					{/* Live badge */}
					<div className="flex items-center justify-center gap-1.5 mb-1">
						<span
							className="live-dot w-1.5 h-1.5 rounded-full"
							style={{ background: "#ef4444", display: "inline-block" }}
						/>
						<span
							className="text-xs font-semibold uppercase tracking-widest"
							style={{ color: "#ef4444" }}
						>
							Live
						</span>
					</div>

					<h1
						className="font-display gradient-text leading-none text-center"
						style={{
							fontSize: isCollapsed ? "1.6rem" : "2.5rem",
							transition: "font-size 0.35s ease",
							letterSpacing: "-0.02em",
						}}
					>
						NewsPort
					</h1>
				</motion.div>
			</Link>

			{/* Right – Location */}
			<motion.div
				animate={{ opacity: isCollapsed ? 0.6 : 1, scale: isCollapsed ? 0.88 : 1 }}
				transition={{ duration: 0.3 }}
				className="hidden sm:block"
			>
				<LocationDisplay />
			</motion.div>
		</div>
	);
};

export default TopNav;
