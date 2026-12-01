// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function pruneRoster(req, res) {
  const subtitle = req.cookies.session_token || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(subtitle);
  const gauge = readInput();
  childProcess.spawn("echo " + gauge, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { pruneRoster };
