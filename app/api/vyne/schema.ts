import { z } from "zod";

// A single file representation
const FileSchema = z.object({
  path: z
    .string()
    .describe(
      "The full path of the file, e.g., 'src/main.jsx' or 'index.html'"
    ),
  contents: z.string().describe("The complete text content of the file."),
});

// The root project schema
export const ProjectSchema = z.object({
  files: z
    .array(FileSchema)
    .describe("A flat list of all files in the project."),
});