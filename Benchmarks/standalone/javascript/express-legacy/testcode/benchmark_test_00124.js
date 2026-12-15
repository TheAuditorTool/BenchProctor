// SPDX-License-Identifier: Apache-2.0

async function splitUnits(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const data = userInput != null ? userInput : '';
  const processed = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await fetch(String(processed), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { splitUnits };
