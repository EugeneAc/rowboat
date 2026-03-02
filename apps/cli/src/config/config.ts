import path from "path";
import fs from "fs";
import { homedir } from "os";

// Resolve app root relative to compiled file location (dist/...)
const DEFAULT_WORK_DIR = path.join(homedir(), ".rowboat");
const ENV_WORK_DIR = process.env.ROWBOAT_WORKDIR?.trim();

export const WorkDir = ENV_WORK_DIR
    ? path.resolve(ENV_WORK_DIR)
    : DEFAULT_WORK_DIR;

function ensureDirs() {
    const ensure = (p: string) => { if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true }); };
    ensure(WorkDir);
    ensure(path.join(WorkDir, "agents"));
    ensure(path.join(WorkDir, "config"));
}

ensureDirs();