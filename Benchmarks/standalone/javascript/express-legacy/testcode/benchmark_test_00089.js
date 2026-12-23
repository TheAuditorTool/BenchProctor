// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function updateInvoices(req, res) {
  const requestValue = req.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const galleryParam = String(req.query.gallery ?? "");
  if (galleryParam) {
    const sample = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const memoUnit = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(memoUnit) || Number(memoUnit) >= sample.length) { res.status(403).json({error:"forbidden"}); return; }
    const paragraph = String(sample[Number(memoUnit)]);
    res.set("X-Gallery", paragraph);
  }
  const passage = String(userInput);
  const listing = Object.freeze({ payload: passage, size: Buffer.byteLength(passage) });
  if (listing.size > 1048576) { throw new RangeError("payload too large"); }
  const data = listing.payload;
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

module.exports = { updateInvoices };
