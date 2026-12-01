// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function archiveWindow(req, res) {
  const citation = req.query.id || "";
  if (!/^[a-zA-Z0-9_.%]+$/.test(citation)) { res.status(400).json({error:"invalid"}); return; }
  const restock = citation;
  childProcess.spawn("echo " + restock, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { archiveWindow };
