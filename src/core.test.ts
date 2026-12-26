import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { loadConfig, configPath } from "./ConfigLoader.js";
import { FSCGrid } from "./FSCGrid.js";
import { transformText, cleanKey } from "./utils.js";

test("default config is created with OQ merge and X filler", async () => { const home = await mkdtemp(join(tmpdir(), "fsc-")); try { const c = await loadConfig({}, home); assert.equal(c["alphabet-rule"], "merge:OQ"); assert.equal(c.filler, "X"); assert.equal(JSON.parse(await readFile(configPath(home), "utf8")).alphabet, ""); } finally { await rm(home, { recursive: true, force: true }); } });
test("CLI options override config and custom alphabet replaces rule", async () => { const home = await mkdtemp(join(tmpdir(), "fsc-")); try { await loadConfig({}, home); const c = await loadConfig({ alphabet: "ABCDEFGHIJKLMNOPRSTUVWXYZ", alphabetRule: "merge:IJ", filler: "Z" }, home); assert.equal(c.alphabet.length, 25); assert.equal(c["alphabet-rule"], "merge:IJ"); assert.equal(c.filler, "Z"); } finally { await rm(home, { recursive: true, force: true }); } });
test("invalid alphabet and rule fail", async () => { const home = await mkdtemp(join(tmpdir(), "fsc-")); try { await assert.rejects(loadConfig({ alphabet: "ABC" }, home), /exactly 25/); await assert.rejects(loadConfig({ alphabetRule: "bad" }, home), /merge:OQ/); } finally { await rm(home, { recursive: true, force: true }); } });
test("grid encoding and decoding round trip", () => { const g = new FSCGrid("SECRET", "CIPHER", "merge:OQ"); const enc = g.encode("H", "E"); assert.deepEqual(g.decode(...enc), ["H", "E"]); });
test("punctuation is kept in place and does not split pairs", () => { const g = new FSCGrid("SECRET", "CIPHER", "merge:OQ"); const out = transformText("A-B!", "enc", g.alphabet, "X", (a,b) => g.encode(a,b)); assert.equal(out[1], "-"); assert.equal(out[3], "!"); assert.equal(out.length, 4); });
test("odd letter count receives configured filler", () => { const g = new FSCGrid("SECRET", "CIPHER", "merge:OQ"); const out = transformText("A", "enc", g.alphabet, "X", (a,b) => g.encode(a,b)); assert.equal(out.length, 2); });
test("key warns and ignores unexpected characters", () => { const warnings: string[] = []; assert.equal(cleanKey("A-ßB", "key", x => warnings.push(x)), "AB"); assert.equal(warnings.length, 1); });
test("merged letters normalize for keys and input", () => { const g = new FSCGrid("QUEEN", "JULY", "merge:OQ"); assert.ok(g.topRight.includes("O")); assert.ok(!g.topRight.includes("Q")); const ij = new FSCGrid("JULY", "QUEEN", "merge:IJ"); assert.ok(ij.topRight.includes("I")); assert.ok(!ij.topRight.includes("J")); });