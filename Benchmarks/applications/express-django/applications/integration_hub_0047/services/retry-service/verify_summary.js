// SPDX-License-Identifier: Apache-2.0

async function verifySummary(req, res) {
  const subtitle = req.body.field || "";
  const payload = { get value() { return subtitle; } };
  const handshake = payload.value;
  JSON.parse(handshake);
  res.json({ done: true });
}

module.exports = { verifySummary };
