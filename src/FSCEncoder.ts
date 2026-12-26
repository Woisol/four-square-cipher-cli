import { FSCGrid } from "./FSCGrid.js";
export class FSCEncoder { constructor(private readonly grid: FSCGrid) {} encode(a: string, b: string): [string, string] { return this.grid.encode(a, b); } }
