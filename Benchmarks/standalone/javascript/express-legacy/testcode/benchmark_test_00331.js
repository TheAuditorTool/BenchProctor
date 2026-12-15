// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function activateListings(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const requested = parseInt(data, 10);
  const wrapped = (requested + 1) | 0;
  if (wrapped !== requested + 1) { res.status(400).json({ error: "result out of range" }); return; }
  const buf = Buffer.alloc(wrapped);
  res.json({ allocated: buf.length }); return;
}

module.exports = { activateListings };
