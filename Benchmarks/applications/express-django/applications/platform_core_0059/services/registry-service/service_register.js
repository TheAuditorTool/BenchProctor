// SPDX-License-Identifier: Apache-2.0

async function registerService(req, res) {
  const summary = req.body?.item?.value || "";
  const tokens = String(summary).split(',').filter((t) => t.length > 0);
  const handshake = tokens.join(' ');
  await fetch("http://secret-broker:8000/fetch_secret", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: handshake})});
  res.json({ done: true });
}

module.exports = { registerService };
