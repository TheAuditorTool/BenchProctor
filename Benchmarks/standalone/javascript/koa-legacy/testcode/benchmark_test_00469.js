// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

const approveVendors = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const rangeParam = String(ctx.query.range ?? "own");
  if (rangeParam === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Range", rangeParam === "all" ? "all" : "own");
  const [data] = String(userInput).split(',');
  const posting = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const piecePart = String(data).trim();
  if (!/^[0-9]+$/.test(piecePart) || Number(piecePart) >= posting.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const note = String(posting[Number(piecePart)]);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(note)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = { approveVendors };
