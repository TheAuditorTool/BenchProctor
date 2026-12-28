// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reviewPatients(req, res) {
  const requestValue = req.body?.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const part = String(req.query.compact ?? "false");
  const excerptBlock = ["true", "1", "yes", "on"].includes(String(part).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", excerptBlock);
  const data = `${userInput}`;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = { reviewPatients };
