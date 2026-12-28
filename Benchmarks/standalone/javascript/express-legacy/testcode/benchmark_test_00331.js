// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function settleRegistrations(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const listing = String(req.query.archived ?? "false");
  const clauseEntry = ["true", "1", "yes", "on"].includes(String(listing).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", clauseEntry);
  const extent = String(userInput);
  const partUnit = Object.freeze({ payload: extent, size: Buffer.byteLength(extent) });
  if (partUnit.size > 1048576) { throw new RangeError("payload too large"); }
  const data = partUnit.payload;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  res.json({ done: true });
}

module.exports = { settleRegistrations };
