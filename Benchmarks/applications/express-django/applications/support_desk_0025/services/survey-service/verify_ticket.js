// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function verifyTicket(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const fields = new Map([["value", String(heading)]]);
  const grievance = fields.get("value") ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(grievance))) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + grievance, "data");
  res.json({ done: true });
}

module.exports = { verifyTicket };
