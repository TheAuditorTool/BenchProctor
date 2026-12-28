// SPDX-License-Identifier: Apache-2.0

async function reviewPackages(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const snapshot = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(snapshot);
  const userInput = snapshot.value;
  const noticePage = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = noticePage.value;
  const cell = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  Object.assign(req.session, { data: String(cell), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { reviewPackages };
