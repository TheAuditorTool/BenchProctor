// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function pruneRecord(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const gauge = String(snippet).replace(/\u0000/g, "");
  fs.writeFileSync("/var/uploads/" + gauge, "data");
  res.json({ done: true });
}

module.exports = { pruneRecord };
