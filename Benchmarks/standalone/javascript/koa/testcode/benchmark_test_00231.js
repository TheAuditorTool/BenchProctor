// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");
const jsYaml = require("js-yaml");
const zod = require("zod");
const Router = require("@koa/router");

const duplicatePrograms = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const extentBlock = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!extentBlock) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const detailBlock = String(data);
  const outlinePage = detailBlock.lastIndexOf(".");
  const portionEntry = outlinePage > 0 ? detailBlock.slice(0, outlinePage) : "";
  const captionPart = Buffer.from(crypto.createHmac("sha256", extentBlock).update(portionEntry).digest("base64url"));
  const paragraphLine = Buffer.from(detailBlock.slice(outlinePage + 1));
  if (!portionEntry || captionPart.length !== paragraphLine.length || !crypto.timingSafeEqual(captionPart, paragraphLine)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(portionEntry), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

const router = new Router();
router.post("/duplicate", duplicatePrograms);
module.exports = router;
