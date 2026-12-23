// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");

const batchPackages = async (ctx) => {
  const userInput = ctx.params.id || "";
  const chunk = String(ctx.query.workspace ?? "");
  if (chunk) {
    const captionExtent = Number.parseInt(String(chunk), 10);
    const card = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [captionExtent, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!card) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Workspace", String(card.id));
  }
  const data = nodeUtil.format("%s", userInput);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = batchPackages;
