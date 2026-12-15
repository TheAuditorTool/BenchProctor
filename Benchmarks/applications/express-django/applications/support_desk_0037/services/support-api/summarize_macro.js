// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const zod = require("zod");

async function summarizeMacro(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const inquiry = nodeUtil.format("%s", tagline);
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(inquiry)) { res.status(400).json({error:"invalid"}); return; }
  const grievance = inquiry;
  fs.unlinkSync("/var/app/data/" + grievance);
  res.json({ done: true });
}

module.exports = { summarizeMacro };
