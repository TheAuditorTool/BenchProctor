// SPDX-License-Identifier: Apache-2.0

async function sweepRetention(req, res) {
  const preface = req.headers["user-agent"] || "";
  const _raw = preface;
  const gauge = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://log-shipper:8000/ship_log", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
  res.json({ done: true });
}

module.exports = { sweepRetention };
