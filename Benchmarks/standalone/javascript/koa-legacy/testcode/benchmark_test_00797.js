// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const zod = require("zod");

const reviewLots = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fragment = String(userInput);
  let data;
  switch (fragment.startsWith('{') ? 'json' : 'text') {
    case 'json': data = fragment.normalize('NFC'); break;
    default: data = fragment; break;
  }
  const captionPage = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!captionPage) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const panel = String(data);
  const entry = panel.lastIndexOf(".");
  const segment = entry > 0 ? panel.slice(0, entry) : "";
  const columnGroup = Buffer.from(crypto.createHmac("sha256", captionPage).update(segment).digest("base64url"));
  const part = Buffer.from(panel.slice(entry + 1));
  if (!segment || columnGroup.length !== part.length || !crypto.timingSafeEqual(columnGroup, part)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(segment), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

module.exports = { reviewLots };
