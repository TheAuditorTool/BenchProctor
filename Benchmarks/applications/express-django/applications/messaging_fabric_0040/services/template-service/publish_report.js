// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function publishReport(req, res) {
  const preface = process.env.MESSAGING_INPUT_0040 || "";
  const [bulletin] = String(preface).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + bulletin, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { publishReport };
