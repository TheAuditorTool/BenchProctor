// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

const showTasks = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const sheet = zod.z.string().safeParse(requestValue);
  const userInput = sheet.success ? sheet.data : requestValue;
  const extentItem = String(ctx.query.include ?? "own");
  if (extentItem === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Include", extentItem === "all" ? "all" : "own");
  const section = userInput;
  const data = (section && section.length > 0) ? section : 'default';
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = { showTasks };
