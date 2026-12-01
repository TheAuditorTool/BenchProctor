// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function routeTicket(req, res) {
  const snippet = fs.readFileSync("/tmp/data", "utf8");
  const trim = (v) => String(v).trim();
  const grievance = trim(snippet);
  await fetch("http://sla-monitor:8000/check_sla", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ done: true });
}

module.exports = { routeTicket };
