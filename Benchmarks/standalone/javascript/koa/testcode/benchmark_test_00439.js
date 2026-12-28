// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const restoreBenefits = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const excerpt = Number.parseInt(String(galleryParam), 10);
    const textColumn = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [excerpt, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!textColumn) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Gallery", String(textColumn.id));
  }
  const text = String(userInput);
  const part = Object.freeze({ payload: text, size: Buffer.byteLength(text) });
  if (part.size > 1048576) { throw new RangeError("payload too large"); }
  const data = part.payload;
  const recordId = Number.parseInt(String(data), 10);
  const detailStrip = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [recordId, String((ctx.session && ctx.session.user) || "")])).rows[0];
  if (!detailStrip) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

module.exports = { restoreBenefits };
