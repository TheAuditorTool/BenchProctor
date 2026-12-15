// SPDX-License-Identifier: Apache-2.0

async function trackContacts(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/contacts/track").post((req, res, next) => trackContacts(req, res).catch(next));
};
