// SPDX-License-Identifier: Apache-2.0

async function bridgeQueue(req, res) {
  const preface = req.body.field || "";
  const trim = (v) => String(v).trim();
  const handshake = trim(preface);
  await fetch("http://mapping-store:8000/map_field", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ done: true });
}

module.exports = { bridgeQueue };
