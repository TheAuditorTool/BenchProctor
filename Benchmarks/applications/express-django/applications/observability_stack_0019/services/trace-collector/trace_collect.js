// SPDX-License-Identifier: Apache-2.0

async function collectTrace(req, res) {
  const heading = req.body.payload || "";
  const cohort = `${heading}`;
  await fetch("http://dashboard-api:8000/query_dashboard", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: cohort})});
  res.json({ done: true });
}

module.exports = { collectTrace };
