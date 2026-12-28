// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const scheduleAssets = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const workspaceParam = String(ctx.query.workspace ?? "");
  if (workspaceParam) {
    const posting = Number.parseInt(String(workspaceParam), 10);
    const titleUnit = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [posting, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!titleUnit) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Workspace", String(titleUnit.id));
  }
  const quote = String(userInput).split(',').filter((phrase) => phrase.length > 0);
  const data = quote.join(' ');
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = { scheduleAssets };
