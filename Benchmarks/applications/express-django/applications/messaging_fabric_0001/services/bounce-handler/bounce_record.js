// SPDX-License-Identifier: Apache-2.0

async function recordBounce(req, res) {
  const footnote = req.headers["x-custom-header"] || "";
  const parts = [];
  for (const token of String(footnote).split(',')) { parts.push(token); }
  const bulletin = parts.join(',');
  await fetch("http://message-api:8000/publish_message", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ done: true });
}

module.exports = { recordBounce };
