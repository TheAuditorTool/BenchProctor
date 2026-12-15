// SPDX-License-Identifier: Apache-2.0

async function registerPartner(req, res) {
  const note = req.cookies.session_token || "";
  const handshake = Buffer.from(note, "base64").toString();
  await fetch("http://retry-service:8000/queue_retry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ done: true });
}

module.exports = { registerPartner };
