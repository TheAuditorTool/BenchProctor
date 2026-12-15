// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function resolveStock(req, res) {
  const blurb = req.headers.authorization || "";
  const formText = String(blurb);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const restock = formData.payload;
  const resolved = path.resolve("/var/app/data", restock);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const backorder = resolved;
  fs.unlinkSync(backorder);
  res.json({ done: true });
}

module.exports = { resolveStock };
