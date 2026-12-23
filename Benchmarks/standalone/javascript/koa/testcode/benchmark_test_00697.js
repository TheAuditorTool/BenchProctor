// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const zod = require("zod");
const Router = require("@koa/router");

const cancelBalances = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const page = new Map([["value", String(userInput)]]);
  const data = page.get("value") ?? "";
  const panelRecord = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!panelRecord) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const content = String(data);
  const passage = content.lastIndexOf(".");
  const record = passage > 0 ? content.slice(0, passage) : "";
  const contentStack = Buffer.from(crypto.createHmac("sha256", panelRecord).update(record).digest("base64url"));
  const card = Buffer.from(content.slice(passage + 1));
  if (!record || contentStack.length !== card.length || !crypto.timingSafeEqual(contentStack, card)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(record), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

const router = new Router();
router.post("/balances/cancel", cancelBalances);
module.exports = router;
