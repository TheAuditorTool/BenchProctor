// SPDX-License-Identifier: Apache-2.0

async function manageSubscription(req, res) {
  const tagline = req.body?.payload || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(tagline).split("\n").forEach(collect);
  const bulletin = lines.join("\n");
  await fetch("http://bounce-handler:8000/record_bounce", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ done: true });
}

module.exports = { manageSubscription };
