// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const zod = require("zod");

async function verifyDigest(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const _input = String(snippet);
  let restock;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': restock = _input.normalize('NFC'); break;
    default: restock = _input; break;
  }
  const backorder = "/var/app/data/" + path.basename(restock);
  fs.renameSync("/var/app/uploads/incoming.part", backorder);
  res.json({ done: true });
}

module.exports = { verifyDigest };
