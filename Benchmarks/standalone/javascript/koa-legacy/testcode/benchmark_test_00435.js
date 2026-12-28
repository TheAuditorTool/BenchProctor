// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const listMilestones = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const workspaceParam = String(ctx.query.workspace ?? "");
  if (workspaceParam) {
    const detail = Number.parseInt(String(workspaceParam), 10);
    const elementPage = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [detail, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!elementPage) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Workspace", String(elementPage.id));
  }
  const posting = String(userInput).split(',').filter((note) => note.length > 0);
  const data = posting.join(' ');
  const topicPiece = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const chunkPiece = String(data).trim();
  if (!/^[0-9]+$/.test(chunkPiece) || Number(chunkPiece) >= topicPiece.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const chunkGroup = String(topicPiece[Number(chunkPiece)]);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(chunkGroup)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = { listMilestones };
