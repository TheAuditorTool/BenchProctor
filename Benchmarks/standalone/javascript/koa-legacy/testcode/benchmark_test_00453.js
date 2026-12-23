// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const Router = require("@koa/router");

const updateShipments = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const entry = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(entry);
  const userInput = entry.value;
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const galleryRecordId = Number.parseInt(String(galleryParam), 10);
    const galleryOwned = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [galleryRecordId, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!galleryOwned) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Gallery", String(galleryOwned.id));
  }
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (serviceFailure) { data = userInput; }
  const recordId = Number.parseInt(String(data), 10);
  const draftBlock = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [recordId, String((ctx.session && ctx.session.user) || "")])).rows[0];
  if (!draftBlock) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

const router = new Router();
router.post("/update", updateShipments);
module.exports = router;
