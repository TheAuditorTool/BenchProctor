// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");

const cancelAllocations = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const paragraph = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!paragraph) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const portionSlip = String(data);
  const sample = portionSlip.lastIndexOf(".");
  const sectionPiece = sample > 0 ? portionSlip.slice(0, sample) : "";
  const summaryField = Buffer.from(crypto.createHmac("sha256", paragraph).update(sectionPiece).digest("base64url"));
  const blockLeaf = Buffer.from(portionSlip.slice(sample + 1));
  if (!sectionPiece || summaryField.length !== blockLeaf.length || !crypto.timingSafeEqual(summaryField, blockLeaf)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(sectionPiece), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

module.exports = { cancelAllocations };
