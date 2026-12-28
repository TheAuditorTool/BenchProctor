// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const Router = require("@koa/router");

const reviewAssets = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const part = Number.parseInt(String(galleryParam), 10);
    const slotPage = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [part, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!slotPage) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Gallery", String(slotPage.id));
  }
  const piece = String(userInput);
  const excerpt = Object.freeze({ payload: piece, size: Buffer.byteLength(piece) });
  if (excerpt.size > 1048576) { throw new RangeError("payload too large"); }
  const data = excerpt.payload;
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

const router = new Router();
router.post("/review", reviewAssets);
module.exports = router;
