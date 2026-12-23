// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const Router = require("@koa/router");

const publishChannels = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const fragment = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!fragment) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const blockPanel = String(data);
  const part = blockPanel.lastIndexOf(".");
  const entry = part > 0 ? blockPanel.slice(0, part) : "";
  const panel = Buffer.from(crypto.createHmac("sha256", fragment).update(entry).digest("base64url"));
  const fieldPart = Buffer.from(blockPanel.slice(part + 1));
  if (!entry || panel.length !== fieldPart.length || !crypto.timingSafeEqual(panel, fieldPart)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(entry), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

const router = new Router();
router.post("/publish", publishChannels);
module.exports = router;
