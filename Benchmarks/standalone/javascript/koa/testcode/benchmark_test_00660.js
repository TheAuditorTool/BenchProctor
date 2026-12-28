// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");

const mergeLeads = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const page = [];
  const restateLeaf = (sampleBatch) => { page.push(sampleBatch); };
  String(userInput).split("\n").forEach(restateLeaf);
  const data = page.join("\n");
  const field = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!field) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const subjectCard = String(data);
  const detailItem = subjectCard.lastIndexOf(".");
  const quoteUnit = detailItem > 0 ? subjectCard.slice(0, detailItem) : "";
  const cellRow = Buffer.from(crypto.createHmac("sha256", field).update(quoteUnit).digest("base64url"));
  const fieldLine = Buffer.from(subjectCard.slice(detailItem + 1));
  if (!quoteUnit || cellRow.length !== fieldLine.length || !crypto.timingSafeEqual(cellRow, fieldLine)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(quoteUnit), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

module.exports = { mergeLeads };
