#!/usr/bin/env node
/**
 * Unified runner for sovdash-people-intel-engine:
 *  1. Syncs & verifies ICC Arrest Warrants -> dist/icc-warrants.json
 *  2. Cross-references World Leaders (VIPs) & Tech Oligarchs -> dist/vips.json, dist/oligarchs.json
 */
import { spawnSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const peopleOnly = process.argv.includes('--people-only');

function runScript(relPath, extraEnv = {}) {
  const fullPath = path.join(ROOT, relPath);
  const res = spawnSync(process.execPath, [fullPath], {
    cwd: ROOT,
    stdio: 'inherit',
    env: { ...process.env, ...extraEnv }
  });
  if (res.status !== 0) {
    process.exit(res.status ?? 1);
  }
}

if (!peopleOnly) {
  console.log('=== [1/2] Syncing ICC Arrest Warrants ===');
  runScript('scripts/sync_icc_warrants.mjs');
}

console.log('=== [2/2] Syncing World Leaders (VIPs) & Tech Oligarchs ===');
runScript('scripts/update-vip-locations.mjs', {
  VIP_OUT_PATH: path.join(ROOT, 'dist', 'vips.json'),
  OLIGARCH_OUT_PATH: path.join(ROOT, 'dist', 'oligarchs.json')
});
