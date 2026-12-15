// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function formatIndex(req, res) {
  const heading = req.headers.referer || "";
  const parts = [];
  for (const token of String(heading).split(',')) { if (token !== '') { parts.push(token); } }
  const parcel = parts.join(',');
  if (!["ls", "cat", "date", "whoami"].includes(parcel)) { res.status(403).json({error:'forbidden'}); return; }
  const consignment = parcel;
  childProcess.spawnSync("sh", { input: "ls -l " + consignment, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { formatIndex };
