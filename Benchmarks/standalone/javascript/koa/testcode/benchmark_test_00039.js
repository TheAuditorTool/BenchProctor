// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const suspendTeams = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const folderParam = String(ctx.query.folder ?? "");
  if (folderParam) {
    const section = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const memoRow = String(folderParam).trim();
    if (!/^[0-9]+$/.test(memoRow) || Number(memoRow) >= section.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const clause = String(section[Number(memoRow)]);
    ctx.set("X-Folder", clause);
  }
  const chunk = [];
  const restateRecord = (strip) => { chunk.push(strip); };
  String(userInput).split("\n").forEach(restateRecord);
  const data = chunk.join("\n");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  ctx.body = { removed }; return;
}

module.exports = { suspendTeams };
