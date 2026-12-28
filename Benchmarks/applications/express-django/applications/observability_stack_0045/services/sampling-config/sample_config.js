// SPDX-License-Identifier: Apache-2.0

async function configureSample(req, res) {
  const heading = (req.body.item && req.body.item.value) || "";
  const cohort = String(heading).split(",").map((part) => part.trim()).join(",");
  await fetch("http://alert-router:8000/route_alert", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: cohort})});
  res.json({ done: true });
}

module.exports = { configureSample };
