// SPDX-License-Identifier: Apache-2.0

async function trackWorkorders(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const snapshot = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(snapshot);
  const userInput = snapshot.value;
  const remarkPage = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = remarkPage.value;
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { trackWorkorders };
