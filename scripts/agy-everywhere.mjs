#!/usr/bin/env node
import path from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';

export * from '../skills/antigravity-everywhere/scripts/agy-everywhere.mjs';
import { runCli } from '../skills/antigravity-everywhere/scripts/agy-everywhere.mjs';

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  runCli();
}
