import React, { useState, useEffect } from "react";

const LocationDisplay = () => {
	const [city, setCity] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		if (!navigator.geolocation) {
			setError("Unavailable");
			setLoading(false);
			return;
		}

		navigator.geolocation.getCurrentPosition(
			async (position) => {
				const { latitude, longitude } = position.coords;
				try {
					const response = await fetch(
						`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
					);
					const data = await response.json();
					setCity(data.address.city || data.address.town || data.address.village || "Unknown");
				} catch {
					setError("Location unavailable");
				}
				setLoading(false);
			},
			(err) => {
				setError(err.code === 1 ? "Access denied" : "Unavailable");
				setLoading(false);
			},
			{ timeout: 8000 }
		);
	}, []);

	return (
		<div className="flex flex-col gap-0.5 items-end">
			<p className="text-xs font-medium" style={{ color: "var(--text-secondary)", letterSpacing: "0.06em" }}>
				YOUR LOCATION
			</p>
			<div className="flex items-center gap-1.5">
				<svg width="11" height="14" viewBox="0 0 12 16" fill="none" style={{ color: "var(--accent-teal)", flexShrink: 0 }}>
					<path d="M6 0C2.69 0 0 2.69 0 6c0 4.5 6 10 6 10s6-5.5 6-10c0-3.31-2.69-6-6-6zm0 8.5A2.5 2.5 0 1 1 6 3.5a2.5 2.5 0 0 1 0 5z" fill="currentColor"/>
				</svg>
				<span
					className="text-sm font-semibold"
					style={{ color: loading ? "var(--text-muted)" : error ? "var(--text-secondary)" : "var(--text-primary)" }}
				>
					{loading ? "Locating…" : error ? error : city}
				</span>
			</div>
		</div>
	);
};

export default LocationDisplay;
