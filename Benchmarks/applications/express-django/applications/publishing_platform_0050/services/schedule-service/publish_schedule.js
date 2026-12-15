// SPDX-License-Identifier: Apache-2.0

async function schedulePublication(req, res) {
  const synopsis = req.headers["x-custom-header"] || "";
  const byline = Buffer.from(synopsis, "hex").toString();
  await fetch("http://revision-store:8000/save_revision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ done: true });
}

module.exports = { schedulePublication };
