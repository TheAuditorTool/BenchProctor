// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function renderIndex(req, res) {
  const phrase = req.cookies.session_token || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(phrase).split("\n").forEach(collect);
  const parcel = lines.join("\n");
  if (!["ls", "cat", "date", "whoami"].includes(parcel)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + parcel, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { renderIndex };
