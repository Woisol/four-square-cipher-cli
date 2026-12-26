export const DEFAULT_RULE = "merge:OQ" as const;
export const DEFAULT_FILLER = "X";
export const DEFAULT_ALPHABET = "ABCDEFGHIKLMNOPRSTUVWXYZ";
export const CONFIG_DIR = ".config/four-square-cipher-cli";
export const CONFIG_FILE = "config.json";
export const ALPHABET_RULES = ["merge:OQ", "merge:IJ"] as const;
export type AlphabetRule = (typeof ALPHABET_RULES)[number];
export interface CipherConfig { alphabet: string; "alphabet-rule": AlphabetRule; filler: string; }
export const DEFAULT_CONFIG: CipherConfig = { alphabet: "", "alphabet-rule": DEFAULT_RULE, filler: DEFAULT_FILLER };
