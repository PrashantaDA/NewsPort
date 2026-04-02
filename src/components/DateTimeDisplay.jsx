import React, { useState, useEffect } from "react";

const DateTimeDisplay = () => {
	const [dateTime, setDateTime] = useState(new Date());

	useEffect(() => {
		const interval = setInterval(() => setDateTime(new Date()), 1000);
		return () => clearInterval(interval);
	}, []);

	const formattedDate = dateTime.toLocaleDateString("en-US", {
		weekday: "short",
		month: "short",
		day: "numeric",
		year: "numeric",
	});

	const formattedTime = dateTime.toLocaleTimeString("en-US", {
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hour12: true,
	});

	return (
		<div className="flex flex-col gap-0.5">
			<p className="text-xs font-medium" style={{ color: "var(--text-secondary)", letterSpacing: "0.06em" }}>
				{formattedDate}
			</p>
			<p
				className="text-sm font-semibold tabular-nums"
				style={{
					fontFamily: "'SF Mono', 'Fira Code', 'Cascadia Code', monospace",
					color: "var(--accent-teal)",
					letterSpacing: "0.05em",
				}}
			>
				{formattedTime}
			</p>
		</div>
	);
};

export default DateTimeDisplay;
