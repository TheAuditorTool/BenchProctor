// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const extendReviews = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const posting = String(ctx.query.folder ?? "");
  if (posting) {
    const noticeExtent = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const phrase = String(posting).trim();
    if (!/^[0-9]+$/.test(phrase) || Number(phrase) >= noticeExtent.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const sectionGroup = String(noticeExtent[Number(phrase)]);
    ctx.set("X-Folder", sectionGroup);
  }
  const recordRow = String(userInput);
  const sheetColumn = Object.freeze({ payload: recordRow, size: Buffer.byteLength(recordRow) });
  if (sheetColumn.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sheetColumn.payload;
  if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

const router = new Router();
router.post("/reviews/extend", extendReviews);
module.exports = router;
