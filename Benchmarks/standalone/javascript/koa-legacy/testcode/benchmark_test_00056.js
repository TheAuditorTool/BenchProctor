// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const zod = require("zod");

const prioritizeForecasts = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fragment = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!fragment) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const itemLine = String(userInput);
  const panel = itemLine.lastIndexOf(".");
  const entry = panel > 0 ? itemLine.slice(0, panel) : "";
  const part = Buffer.from(crypto.createHmac("sha256", fragment).update(entry).digest("base64url"));
  const paragraphSlip = Buffer.from(itemLine.slice(panel + 1));
  if (!entry || part.length !== paragraphSlip.length || !crypto.timingSafeEqual(part, paragraphSlip)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(entry), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

module.exports = prioritizeForecasts;
