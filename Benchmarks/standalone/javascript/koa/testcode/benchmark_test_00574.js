// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const createMemberships = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const folderParam = String(ctx.query.folder ?? "");
  if (folderParam) {
    const sheet = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const noteLine = String(folderParam).trim();
    if (!/^[0-9]+$/.test(noteLine) || Number(noteLine) >= sheet.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const strip = String(sheet[Number(noteLine)]);
    ctx.set("X-Folder", strip);
  }
  const chunk = [];
  const convertCard = (clause) => { chunk.push(clause); };
  String(userInput).split("\n").forEach(convertCard);
  const data = chunk.join("\n");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data), owner: String((ctx.session && ctx.session.user) || "") }).del();
  ctx.body = { removed }; return;
}

module.exports = { createMemberships };
