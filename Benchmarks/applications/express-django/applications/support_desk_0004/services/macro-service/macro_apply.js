// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function applyMacro(req, res) {
  const passage = fs.readFileSync("/tmp/data", "utf8");
  const trim = (v) => String(v).trim();
  const grievance = trim(passage);
  await fetch("http://escalation-service:8000/raise_escalation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ done: true });
}

module.exports = { applyMacro };
