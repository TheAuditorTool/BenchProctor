// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

async function validateRoster(req, res) {
  const synopsis = req.headers.authorization || "";
  const transcript = nodeUtil.format("%s", synopsis);
  if (!/^[a-zA-Z0-9_.%]+$/.test(transcript)) { res.status(400).json({error:"invalid"}); return; }
  const footnote = transcript;
  childProcess.spawn("echo " + footnote, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { validateRoster };
