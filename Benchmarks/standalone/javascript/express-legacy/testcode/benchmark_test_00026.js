// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function publishReservations(req, res) {
  const userInput = req.cookies.session_token || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { publishReservations };
