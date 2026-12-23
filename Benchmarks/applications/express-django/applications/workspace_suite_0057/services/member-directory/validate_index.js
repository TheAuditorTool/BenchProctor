// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function validateIndex(req, res) {
  const note = req.body?.item?.value || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(note).split("\n").forEach(collect);
  const summary = lines.join("\n");
  childProcess.execFile("ls", ["-l", "--", String(summary)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { validateIndex };
