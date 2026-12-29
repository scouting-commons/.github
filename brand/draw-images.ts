// Draws the README banners and the repos' social preview images.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { render } from "takumi-js";
import { container, image, text } from "takumi-js/helpers";

type Project = {
	file: string;
	name: string;
	tagline: string;
	logo?: "logo.svg" | "logo-tent.svg";
	// Printed on the social preview. Without one, only a banner is drawn.
	description?: string;
};

const PROJECT_TAGLINE = "A Scouting Commons project";

const projects: Project[] = [
	{
		file: "scouting-commons",
		name: "Scouting Commons",
		tagline: "scoutingcommons.org",
		description:
			"Community-built tools and open data for the Scouting community",
	},
	{
		file: "scouting-api",
		name: "scouting-api",
		tagline: PROJECT_TAGLINE,
		description:
			"Docs, a TypeScript client, and an MCP server for Scouting America's APIs",
	},
	{
		file: "scouting-mcp",
		name: "scouting-mcp",
		tagline: PROJECT_TAGLINE,
	},
	{
		file: "scouting411",
		name: "Scouting411",
		tagline: PROJECT_TAGLINE,
		logo: "logo-tent.svg",
		description:
			"The unofficial aggregator for official Scouting America news and resources",
	},
	{
		file: "awesome-scouting",
		name: "Awesome Scouting",
		tagline: PROJECT_TAGLINE,
		description:
			"Open-source software and free resources for Scouting America units and programs",
	},
	{
		file: "webmaster-discord",
		name: "Webmaster",
		tagline: PROJECT_TAGLINE,
		description: "Scouting utilities for Discord",
	},
];

async function loadFont(name: string, packageName: string) {
	const file = import.meta.resolve(
		`@fontsource-variable/${packageName}/files/${packageName}-latin-wght-normal.woff2`,
	);
	return { name, data: await readFile(fileURLToPath(file)) };
}

function toDataUrl(svg: string): string {
	return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

const fonts = await Promise.all([
	loadFont("National Park", "national-park"),
	loadFont("Public Sans", "public-sans"),
]);
const logos = {
	"logo.svg": toDataUrl(await readFile("logo.svg", "utf8")),
	"logo-tent.svg": toDataUrl(await readFile("logo-tent.svg", "utf8")),
};
const contours = toDataUrl(
	(await readFile("topo.svg", "utf8")).replace(
		'stroke="#000"',
		'stroke="#fff"',
	),
);

function drawBackground() {
	return image({
		src: contours,
		style: {
			position: "absolute",
			inset: 0,
			width: "100%",
			height: "100%",
			objectFit: "cover",
			opacity: 0.14,
		},
	});
}

function drawBanner({ name, tagline, logo = "logo.svg" }: Project) {
	return container({
		style: {
			width: "100%",
			height: "100%",
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			gap: 56,
			borderRadius: 32,
			overflow: "hidden",
			backgroundColor: "#16432f",
			color: "#fff",
		},
		children: [
			drawBackground(),
			image({
				src: logos[logo],
				width: 184,
				height: 184,
				style: { position: "relative" },
			}),
			container({
				style: {
					position: "relative",
					display: "flex",
					flexDirection: "column",
					gap: 12,
				},
				children: [
					text(name, {
						fontFamily: "National Park",
						fontSize: 120,
						fontWeight: 700,
						lineHeight: 1.05,
					}),
					text(tagline, {
						fontFamily: "Public Sans",
						fontSize: 44,
						color: "#f2b866",
					}),
				],
			}),
		],
	});
}

function drawSocialPreview(
	{ name, tagline, logo = "logo.svg" }: Project,
	description: string,
) {
	return container({
		style: {
			width: "100%",
			height: "100%",
			display: "flex",
			flexDirection: "column",
			justifyContent: "space-between",
			padding: 80,
			backgroundColor: "#16432f",
			color: "#fff",
			fontFamily: "Public Sans",
		},
		children: [
			drawBackground(),
			container({
				style: {
					position: "relative",
					display: "flex",
					alignItems: "center",
					gap: 28,
				},
				children: [
					image({ src: logos[logo], width: 96, height: 96 }),
					text(`${tagline} (unofficial)`, { fontSize: 36, fontWeight: 600 }),
				],
			}),
			container({
				style: {
					position: "relative",
					display: "flex",
					flexDirection: "column",
					gap: 24,
				},
				children: [
					text(name, {
						fontFamily: "National Park",
						fontSize: 112,
						fontWeight: 700,
						lineHeight: 1.05,
					}),
					text(description, { fontSize: 40, color: "#f2b866" }),
				],
			}),
		],
	});
}

await mkdir("banners", { recursive: true });
await mkdir("social-previews", { recursive: true });

await Promise.all(
	projects.map(async (project) => {
		await writeFile(
			`banners/${project.file}.png`,
			await render(drawBanner(project), {
				width: 1600,
				height: 400,
				format: "png",
				fonts,
			}),
		);
		if (!project.description) return;
		await writeFile(
			`social-previews/${project.file}.png`,
			await render(drawSocialPreview(project, project.description), {
				width: 1280,
				height: 640,
				format: "png",
				fonts,
			}),
		);
	}),
);
