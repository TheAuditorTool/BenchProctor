// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const zod = require("zod");

async function validateSummary(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const subject = String(caption).replace(/\u0000/g, "");
  const tagline = path.resolve("/var/app/data", subject);
  if (!tagline.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", tagline);
  res.json({ done: true });
}

module.exports = { validateSummary };
