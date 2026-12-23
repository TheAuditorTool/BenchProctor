// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const Router = require("@koa/router");

const pinDepartments = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const page = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!page) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const listingLine = String(data);
  const passage = listingLine.lastIndexOf(".");
  const section = passage > 0 ? listingLine.slice(0, passage) : "";
  const record = Buffer.from(crypto.createHmac("sha256", page).update(section).digest("base64url"));
  const portionLine = Buffer.from(listingLine.slice(passage + 1));
  if (!section || record.length !== portionLine.length || !crypto.timingSafeEqual(record, portionLine)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(section), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

const router = new Router();
router.post("/pin", pinDepartments);
module.exports = router;
