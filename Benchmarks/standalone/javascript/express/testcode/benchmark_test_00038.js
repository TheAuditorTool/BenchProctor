// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reserveLeads(req, res) {
  const requestValue = req.body?.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const part = String(req.query.compact ?? "false");
  const draftEntry = ["true", "1", "yes", "on"].includes(String(part).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", draftEntry);
  const data = `${userInput}`;
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = { reserveLeads };
