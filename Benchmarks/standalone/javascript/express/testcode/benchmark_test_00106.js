// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function holdClinics(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const target = String(userInput);
  if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\") || /[\x00-\x20]/.test(target)) { res.status(400).json({error:"invalid redirect"}); return; }
  const processed = target;
  res.location(String(processed)).sendStatus(303); return;
}

module.exports = { holdClinics };
