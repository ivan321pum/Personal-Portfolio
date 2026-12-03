"use client";

import { motion } from "framer-motion";

interface ProjectCardProps {
	project: any;
	lang: "es" | "en" | "cat" | "nl";
	index?: number;
	viewProject: string;
}

export default function ProjectCard({
	project,
	lang,
	index = 0,
	viewProject,
}: ProjectCardProps) {
	const langPath = lang === "cat" ? "cat" : lang;
	const tr = project.translations[lang];

	return (
		<motion.a
			href={`/${langPath}/projects/${project.id}/`}
			initial={{ opacity: 0, y: 40 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: "-60px" }}
			transition={{
				duration: 0.55,
				delay: index * 0.1,
				ease: [0.22, 0.61, 0.36, 1],
			}}
			whileHover={{ y: -6 }}
			className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-secundario/15 bg-fondo shadow-lg transition-shadow duration-300 hover:shadow-2xl"
			aria-label={tr.title}
		>
			<div className="relative overflow-hidden">
				<motion.img
					src={project.image}
					alt={tr.title}
					loading="lazy"
					className="aspect-video w-full object-cover"
					whileHover={{ scale: 1.06 }}
					transition={{ duration: 0.45, ease: "easeOut" }}
				/>
			</div>

			<div className="relative flex flex-1 flex-col gap-4 p-6">
				<div>
					<p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-secundario/80">
						{project.tags[0]}
					</p>
					<h3 className="text-2xl font-black uppercase leading-none tracking-[-0.04em] text-primario">
						{tr.title}
					</h3>
				</div>

				<p className="text-base leading-[1.7] text-texto/90">{tr.description}</p>

				<div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
					<div className="flex flex-wrap gap-2">
						{project.tags.map((tag: string) => (
							<span
								key={tag}
								className="rounded-full border border-secundario/25 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-secundario"
							>
								{tag}
							</span>
						))}
					</div>

					<span className="inline-flex w-fit rounded-full bg-secundario px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-fondo transition-colors group-hover:bg-primario">
						{viewProject} →
					</span>
				</div>
			</div>
		</motion.a>
	);
}
