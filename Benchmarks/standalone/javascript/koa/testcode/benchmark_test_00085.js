// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const suspendReservations = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const galleryOwnedRecords = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const galleryPosition = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(galleryPosition) || Number(galleryPosition) >= galleryOwnedRecords.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const galleryProcessed = String(galleryOwnedRecords[Number(galleryPosition)]);
    ctx.set("X-Gallery", galleryProcessed);
  }
  const part = [];
  for (const partCard of String(userInput).split(',')) { if (partCard !== '') { part.push(partCard); } }
  const data = part.join(',');
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data), owner: String((ctx.session && ctx.session.user) || "") }).del();
  ctx.body = { removed }; return;
}

module.exports = { suspendReservations };
