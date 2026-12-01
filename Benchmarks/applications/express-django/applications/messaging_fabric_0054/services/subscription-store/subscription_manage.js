// SPDX-License-Identifier: Apache-2.0

async function manageSubscription(req, res) {
  const subtitle = req.body.payload || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const bulletin = normalize(subtitle);
  await fetch("http://message-api:8000/publish_message", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ done: true });
}

module.exports = { manageSubscription };
