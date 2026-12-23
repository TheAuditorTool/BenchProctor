// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");
const zod = require("zod");

const assignAssets = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const section = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!section) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const sectionPanel = String(data);
  const record = sectionPanel.lastIndexOf(".");
  const portion = record > 0 ? sectionPanel.slice(0, record) : "";
  const card = Buffer.from(crypto.createHmac("sha256", section).update(portion).digest("base64url"));
  const contentPart = Buffer.from(sectionPanel.slice(record + 1));
  if (!portion || card.length !== contentPart.length || !crypto.timingSafeEqual(card, contentPart)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(portion), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

module.exports = { assignAssets };
