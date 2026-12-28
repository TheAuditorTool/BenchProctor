// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const transferWarehouses = async (ctx) => {
  const userInput = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const part = String(ctx.query.include ?? "own");
  if (part === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Include", part === "all" ? "all" : "own");
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const sheetRow = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const excerpt = String(data).trim();
  if (!/^[0-9]+$/.test(excerpt) || Number(excerpt) >= sheetRow.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const recordPanel = String(sheetRow[Number(excerpt)]);
  const recordId = Number.parseInt(String(recordPanel), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

const router = new Router();
router.post("/transfer", transferWarehouses);
module.exports = router;
