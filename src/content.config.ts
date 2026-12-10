import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

// Load Markdown and MDX files in the `src/content/blog/` directory.
const blogGlob = glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" });

const blog = defineCollection({
	// Clear the store before loading. When the folder has no posts, Astro's glob
	// loader returns early without pruning, so a cached store (e.g. Cloudflare's
	// build cache) keeps deleted posts and the build tries to render them.
	loader: {
		name: "blog-loader",
		load: async (context) => {
			context.store.clear();
			return blogGlob.load(context);
		},
	},
	// Type-check frontmatter using a schema
	schema: z.object({
		title: z.string(),
		description: z.string(),
		// Transform string to Date object
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: z.string().optional(),
	}),
});

export const collections = { blog };
