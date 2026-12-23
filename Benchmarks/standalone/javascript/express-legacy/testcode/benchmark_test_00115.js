// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function transferEstimates(req, res) {
  const requestValue = req.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const galleryParam = String(req.query.gallery ?? "");
  if (galleryParam) {
    const sample = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const elementStack = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(elementStack) || Number(elementStack) >= sample.length) { res.status(403).json({error:"forbidden"}); return; }
    const element = String(sample[Number(elementStack)]);
    res.set("X-Gallery", element);
  }
  const quote = String(userInput);
  const column = Object.freeze({ payload: quote, size: Buffer.byteLength(quote) });
  if (column.size > 1048576) { throw new RangeError("payload too large"); }
  const data = column.payload;
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ? AND owner = ?", ["", String(data), String((req.session && req.session.user) || "")]);
  res.json({ cleared: true }); return;
}

module.exports = { transferEstimates };
