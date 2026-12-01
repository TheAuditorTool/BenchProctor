// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function reconcileRedaction(req, res) {
  const memo = (req.body.variables && req.body.variables.input) || "";
  const trim = (v) => String(v).trim();
  const addendum = trim(memo);
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(addendum)) { res.status(400).json({error:"invalid"}); return; }
  const dossier = addendum;
  const fileContent = fs.readFileSync("/var/app/data/" + dossier, "utf8");
  res.send(fileContent);
}

module.exports = { reconcileRedaction };
