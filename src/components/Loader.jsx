const SkeletonCard = ({ tall = false }) => (
	<div
		className="glass-card overflow-hidden flex flex-col"
		style={{ minHeight: tall ? "400px" : "320px" }}
	>
		{/* Image skeleton */}
		<div
			className="skeleton flex-shrink-0"
			style={{ height: tall ? "220px" : "180px" }}
		/>
		{/* Content */}
		<div className="p-5 flex flex-col gap-3 flex-grow">
			<div className="skeleton h-5 w-3/4 rounded" />
			<div className="skeleton h-4 w-full rounded" />
			<div className="skeleton h-4 w-5/6 rounded" />
			<div className="flex-grow" />
			<div className="flex justify-between items-center pt-2" style={{ borderTop: "1px solid var(--border-subtle)" }}>
				<div className="skeleton h-3 w-20 rounded" />
				<div className="skeleton h-7 w-24 rounded-lg" />
			</div>
		</div>
	</div>
);

const Loader = () => (
	<div className="container max-w-screen-xl mx-auto px-4 py-8">
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			<div className="md:col-span-2 lg:col-span-1">
				<SkeletonCard tall />
			</div>
			{[...Array(5)].map((_, i) => (
				<SkeletonCard key={i} />
			))}
		</div>
	</div>
);

export default Loader;
