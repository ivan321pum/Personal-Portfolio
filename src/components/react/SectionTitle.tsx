"use client";

import { motion } from "framer-motion";

const container = {
	hidden: {},
	visible: { transition: { staggerChildren: 0.07 } },
};

const word = {
	hidden: { y: "110%" },
	visible: {
		y: 0,
		transition: { duration: 0.45, ease: [0.22, 0.61, 0.36, 1] as const },
	},
};

export default function SectionTitle({
	text,
	as = "h2",
	className = "",
}: {
	text: string;
	as?: "h1" | "h2";
	className?: string;
}) {
	const Tag = as === "h1" ? motion.h1 : motion.h2;
	const words = text.split(" ");

	return (
		<Tag
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true, margin: "-80px" }}
			variants={container}
			className={className}
			aria-label={text}
		>
			{words.map((w, i) => (
				<span
					key={i}
					className="inline-block overflow-hidden pb-[0.12em] align-bottom -mb-[0.12em]"
				>
					<motion.span variants={word} className="inline-block will-change-transform">
						{w}
						{i < words.length - 1 ? " " : ""}
					</motion.span>
				</span>
			))}
		</Tag>
	);
}
