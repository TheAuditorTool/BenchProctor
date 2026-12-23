// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const listPositions = async (ctx) => {
  const userInput = ctx.params.id || "";
  const workspaceParam = String(ctx.query.workspace ?? "");
  if (workspaceParam) {
    const record = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const fragmentItem = String(workspaceParam).trim();
    if (!/^[0-9]+$/.test(fragmentItem) || Number(fragmentItem) >= record.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const panel = String(record[Number(fragmentItem)]);
    ctx.set("X-Workspace", panel);
  }
  const data = `${userInput}`;
  const entry = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const outline = String(data).trim();
  if (!/^[0-9]+$/.test(outline) || Number(outline) >= entry.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const cardStrip = String(entry[Number(outline)]);
  const recordId = Number.parseInt(String(cardStrip), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

const router = new Router();
router.post("/positions/list/:id", listPositions);
module.exports = router;
