// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function formatDigest(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const text = String(phrase);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const consignment = collected.join('');
  if (!/^(asc|desc|name|created)$/.test(String(consignment))) { res.status(400).json({error:"invalid"}); return; }
  const parcel = consignment;
  fs.writeFileSync("/var/uploads/" + parcel, "data");
  res.json({ done: true });
}

module.exports = { formatDigest };
