// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");

const holdExpenses = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const part = String(userInput).split(',').filter((textRecord) => textRecord.length > 0);
  const data = part.join(' ');
  const segment = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!segment) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const entry = String(data);
  const panel = entry.lastIndexOf(".");
  const paragraphPiece = panel > 0 ? entry.slice(0, panel) : "";
  const fragment = Buffer.from(crypto.createHmac("sha256", segment).update(paragraphPiece).digest("base64url"));
  const detailPage = Buffer.from(entry.slice(panel + 1));
  if (!paragraphPiece || fragment.length !== detailPage.length || !crypto.timingSafeEqual(fragment, detailPage)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(paragraphPiece), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

module.exports = { holdExpenses };
