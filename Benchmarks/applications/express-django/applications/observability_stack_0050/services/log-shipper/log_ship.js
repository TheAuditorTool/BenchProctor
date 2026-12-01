// SPDX-License-Identifier: Apache-2.0

async function shipLog(req, res) {
  const subtitle = req.body?.field || "";
  const parts = [];
  for (const token of String(subtitle).split(',')) { parts.push(token); }
  const gauge = parts.join(',');
  await fetch("http://alert-router:8000/route_alert", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
  res.json({ done: true });
}

module.exports = { shipLog };
