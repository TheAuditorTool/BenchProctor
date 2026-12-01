// SPDX-License-Identifier: Apache-2.0

async function manageSubscription(req, res) {
  const memo = req.params.id || "";
  const tokens = String(memo).split(',').filter((t) => t.length > 0);
  const bulletin = tokens.join(' ');
  await fetch("http://digest-service:8000/roll_digest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ done: true });
}

module.exports = { manageSubscription };
