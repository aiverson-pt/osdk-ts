import path from "node:path";
import type { GenerateContext } from "../GenerateContext/GenerateContext";
import { formatTs } from "../util/test/formatTs.js";

export async function generateOntologyJson(
    { fs, outDir, sanitizedOntology }: GenerateContext,
): Promise<void> {
    await fs.writeFile(
        path.join(outDir, "ontology.json.ts"),
        await formatTs(`
        import type { WireOntologyDefinition } from "@osdk/api";

        export const $ontologyDefinition = ${JSON.stringify(sanitizedOntology, null, 2)} as const satisfies WireOntologyDefinition;
      `),
    );
}