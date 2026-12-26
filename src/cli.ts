#!/usr/bin/env node
import { createProgram } from "./CliParser.js";
createProgram().parseAsync(process.argv).catch((error: Error) => { process.stderr.write(error.message + "\n"); process.exitCode = 1; });
