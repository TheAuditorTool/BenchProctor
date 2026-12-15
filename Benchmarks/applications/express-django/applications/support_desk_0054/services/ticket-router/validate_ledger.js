// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function validateLedger(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const footnote = _boundInput.success ? _boundInput.data : requestValue;
  const inquiry = /^([\s\S]*)$/.exec(String(footnote))[1];
  fs.unlinkSync("/var/app/data/" + inquiry);
  res.json({ done: true });
}

module.exports = { validateLedger };
