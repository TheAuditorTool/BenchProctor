// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function verifyComment(req, res) {
  const citation = process.env.WORKSPACE_INPUT_0005 || "";
  const parts = [];
  for (const token of String(citation).split(',')) { parts.push(token); }
  const snippet = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(snippet))) { res.status(400).json({error:"invalid"}); return; }
  const caption = snippet;
  childProcess.exec("echo " + caption, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { verifyComment };
