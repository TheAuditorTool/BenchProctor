// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function mergeStatement(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const footnote = _boundInput.success ? _boundInput.data : requestValue;
  const remittance = [String(footnote), ""].filter((item) => item.length > 0)[0] ?? "";
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + remittance);
  res.json({ done: true });
}

module.exports = { mergeStatement };
