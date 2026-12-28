// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const Router = require("@koa/router");

const splitFulfillments = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const column = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!column) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const passageLeaf = String(userInput);
  const paragraphStack = passageLeaf.lastIndexOf(".");
  const columnCard = paragraphStack > 0 ? passageLeaf.slice(0, paragraphStack) : "";
  const topicCard = Buffer.from(crypto.createHmac("sha256", column).update(columnCard).digest("base64url"));
  const titleBlock = Buffer.from(passageLeaf.slice(paragraphStack + 1));
  if (!columnCard || topicCard.length !== titleBlock.length || !crypto.timingSafeEqual(topicCard, titleBlock)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(columnCard), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

const router = new Router();
router.post("/fulfillments/split", splitFulfillments);
module.exports = router;
