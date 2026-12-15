// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function resolveRecord(req, res) {
  const phrase = req.headers.referer || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(phrase).split("\n").forEach(collect);
  const consignment = lines.join("\n");
  childProcess.exec("echo " + consignment, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { resolveRecord };
