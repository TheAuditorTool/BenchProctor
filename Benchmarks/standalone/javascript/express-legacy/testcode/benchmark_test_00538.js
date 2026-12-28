// SPDX-License-Identifier: Apache-2.0

async function listPrescriptions(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const slot = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(slot);
  const userInput = slot.value;
  const pageCard = [];
  for (const block of String(userInput).split(',')) { if (block !== '') { pageCard.push(block); } }
  const data = pageCard.join(',');
  res.setHeader("Set-Cookie", "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.append("Set-Cookie", "token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/prescriptions/list").post((req, res, next) => listPrescriptions(req, res).catch(next));
};
