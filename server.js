const path = require("node:path");
const { spawn } = require("node:child_process");

const projectDir = path.join(__dirname, "poultry-farm-ai");
const serverEntry = path.join(projectDir, "server", "server.js");

const child = spawn(process.execPath, [serverEntry], {
  cwd: projectDir,
  stdio: "inherit",
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 0);
});
