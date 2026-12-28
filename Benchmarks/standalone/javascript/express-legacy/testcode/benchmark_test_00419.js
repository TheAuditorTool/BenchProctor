// SPDX-License-Identifier: Apache-2.0

async function unlockTickets(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const slot = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(slot);
  const userInput = slot.value;
  const draftColumn = [];
  for (const part of String(userInput).split(',')) { if (part !== '') { draftColumn.push(part); } }
  const data = draftColumn.join(',');
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.append("Set-Cookie", "token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/tickets/unlock").post((req, res, next) => unlockTickets(req, res).catch(next));
};
