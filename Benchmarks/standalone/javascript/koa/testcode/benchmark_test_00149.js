// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

const rescheduleWarehouses = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const excerpt = String(ctx.query.scope ?? "own");
  if (excerpt === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Scope", excerpt === "all" ? "all" : "own");
  const data = [String(userInput), ""].filter((cellCard) => cellCard.length > 0)[0] ?? "";
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = { rescheduleWarehouses };
