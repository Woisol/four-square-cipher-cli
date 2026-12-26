import { Command } from "commander";
import { readFile, writeFile } from "node:fs/promises";
import { loadConfig } from "./ConfigLoader.js";
import { FSCGrid } from "./FSCGrid.js";
import { FSCEncoder } from "./FSCEncoder.js";
import { FSCDecoder } from "./FSCDecoder.js";
import { cleanKey, normalizeMergedLetters, transformText } from "./utils.js";
export function createProgram(): Command {
 const program = new Command().name("four-square-cipher").description("Classical four-square cipher CLI").showHelpAfterError();
 for (const mode of ["enc", "dec"] as const) {
  program.command(mode).description(mode === "enc" ? "Encode text" : "Decode text")
   .option("--key1 <key>", "first key").option("--key2 <key>", "second key")
   .option("-k, --key <key>", "provide keys in order", (v: string, prev: string[]) => [...prev, v], [] as string[])
   .option("-i, --in <text>", "input text").option("--in-file <path>", "read input file")
   .option("-o, --out <path>", "output file").option("--alphabet <letters>", "custom 25-letter alphabet")
   .option("--alphabet-rule <rule>", "merge:OQ or merge:IJ").option("--filler <letter>", "odd encryption filler")
   .action(async (o: any) => {
    const ks: string[] = o.key ?? [];
    if (ks.length && (o.key1 || o.key2)) throw new Error("Use either named keys or repeated --key");
    if ((ks.length && ks.length !== 2) || (!ks.length && (!o.key1 || !o.key2))) throw new Error("Provide --key1 and --key2, or exactly two -k/--key options");
    if (o.in === undefined && o.inFile === undefined) throw new Error("Provide -i/--in or --in-file");
    if (o.in !== undefined && o.inFile !== undefined) process.stderr.write("Warning: both --in and --in-file provided; using --in.\n");
    const warn = (s: string) => process.stderr.write(s + "\n");
    const k1 = cleanKey(ks.length ? ks[0]! : o.key1, "key1", warn), k2 = cleanKey(ks.length ? ks[1]! : o.key2, "key2", warn);
    const cfg = await loadConfig({ alphabet: o.alphabet, alphabetRule: o.alphabetRule, filler: o.filler });
    const input = o.in !== undefined ? o.in : await readFile(o.inFile, "utf8");
    const grid = new FSCGrid(k1, k2, cfg.alphabet || cfg["alphabet-rule"]);
    const enc = new FSCEncoder(grid), dec = new FSCDecoder(grid);
    const result = transformText(cfg.alphabet ? input : normalizeMergedLetters(input, grid.alphabet), mode, grid.alphabet, cfg.filler, (a,b) => mode === "enc" ? enc.encode(a,b) : dec.decode(a,b));
    if (o.out) await writeFile(o.out, result, "utf8"); else process.stdout.write(result);
   });
 }
 return program;
}