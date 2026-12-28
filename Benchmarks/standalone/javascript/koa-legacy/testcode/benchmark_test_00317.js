// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const Router = require("@koa/router");

const lockJobs = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const stripGroup = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = stripGroup.value;
  const elementBlock = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!elementBlock) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const rowTile = String(data);
  const cardColumn = rowTile.lastIndexOf(".");
  const fieldLot = cardColumn > 0 ? rowTile.slice(0, cardColumn) : "";
  const sentenceItem = Buffer.from(crypto.createHmac("sha256", elementBlock).update(fieldLot).digest("base64url"));
  const clauseRecord = Buffer.from(rowTile.slice(cardColumn + 1));
  if (!fieldLot || sentenceItem.length !== clauseRecord.length || !crypto.timingSafeEqual(sentenceItem, clauseRecord)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(fieldLot), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

const router = new Router();
router.post("/jobs/lock", lockJobs);
module.exports = router;
