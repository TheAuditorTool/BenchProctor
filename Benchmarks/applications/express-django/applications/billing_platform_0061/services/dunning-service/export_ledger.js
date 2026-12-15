// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function exportLedger(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const footnote = _boundInput.success ? _boundInput.data : requestValue;
  const remittance = [String(footnote), ""].filter((item) => item.length > 0)[0] ?? "";
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(remittance)) { res.status(400).json({error:"invalid"}); return; }
  const arrears = remittance;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + arrears);
  res.json({ done: true });
}

module.exports = { exportLedger };
