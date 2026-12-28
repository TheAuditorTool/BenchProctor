// SPDX-License-Identifier: Apache-2.0

async function pinReviews(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const galleryParam = String(req.query.gallery ?? "");
  if (galleryParam) {
    const galleryOwnedRecords = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const galleryPosition = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(galleryPosition) || Number(galleryPosition) >= galleryOwnedRecords.length) { res.status(403).json({error:"forbidden"}); return; }
    const galleryProcessed = String(galleryOwnedRecords[Number(galleryPosition)]);
    res.set("X-Gallery", galleryProcessed);
  }
  const field = [];
  field.push(String(userInput));
  const data = field.join("");
  const pageCard = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const remark = String(data).trim();
  if (!/^[0-9]+$/.test(remark) || Number(remark) >= pageCard.length) { res.status(403).json({error:"forbidden"}); return; }
  const subject = String(pageCard[Number(remark)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(subject)]);
  res.json({ cleared: true }); return;
}

module.exports = { pinReviews };
