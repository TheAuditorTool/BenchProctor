// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function normalizePolicy(req, res) {
  const citation = req.query.id || "";
  const payload = { get value() { return citation; } };
  const grievance = payload.value;
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(grievance)) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = grievance;
  const fileContent = fs.readFileSync("/var/app/data/" + inquiry, "utf8");
  res.send(fileContent);
}

module.exports = { normalizePolicy };
