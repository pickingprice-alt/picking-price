import { spawn } from "node:child_process";

const child = spawn(
  process.execPath,
  ["--import", "tsx", "server/index.ts"],
  { stdio: "inherit", env: process.env }
);

child.on("exit", (code) => process.exit(code ?? 1));
for (const sig of ["SIGTERM", "SIGINT"]) {
  process.on(sig, () => child.kill(sig));
}
