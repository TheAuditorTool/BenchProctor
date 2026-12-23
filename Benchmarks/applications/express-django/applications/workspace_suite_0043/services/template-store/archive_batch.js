// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function archiveBatch(req, res) {
  const note = req.body?.item?.value || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(note).split("\n").forEach(collect);
  const footnote = lines.join("\n");
  childProcess.spawn("echo " + footnote, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { archiveBatch };
