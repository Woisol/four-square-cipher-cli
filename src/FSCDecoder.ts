import { FSCGrid } from "./FSCGrid.js";
export class FSCDecoder { constructor(private readonly grid: FSCGrid) {} decode(a: string, b: string): [string, string] { return this.grid.decode(a, b); } }
