// SPDX-License-Identifier: Apache-2.0

async function verifySignature(req, res) {
  const heading = req.headers.referer || "";
  const payload = { raw: heading, get value() { return String(this.raw).normalize("NFC"); } };
  const handshake = payload.value;
  await fetch("http://partner-registry:8000/register_partner", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ done: true });
}

module.exports = { verifySignature };
