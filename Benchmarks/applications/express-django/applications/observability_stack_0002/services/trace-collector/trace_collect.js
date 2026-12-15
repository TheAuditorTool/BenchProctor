// SPDX-License-Identifier: Apache-2.0

async function collectTrace(req, res) {
  const headline = req.params.id || "";
  const cohort = headline != null ? headline : '';
  await fetch("http://metrics-ingest:8000/ingest_metric", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: cohort})});
  res.json({ done: true });
}

module.exports = { collectTrace };
