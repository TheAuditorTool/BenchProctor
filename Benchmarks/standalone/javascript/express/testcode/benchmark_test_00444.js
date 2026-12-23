// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");

async function reconcilePrescriptions(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const element = userInput;
  const data = (element && element.length > 0) ? element : 'default';
  const noteSheet = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!noteSheet) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const outline = String(data);
  const snapshot = outline.lastIndexOf(".");
  const subject = snapshot > 0 ? outline.slice(0, snapshot) : "";
  const entrySheet = Buffer.from(crypto.createHmac("sha256", noteSheet).update(subject).digest("base64url"));
  const heading = Buffer.from(outline.slice(snapshot + 1));
  if (!subject || entrySheet.length !== heading.length || !crypto.timingSafeEqual(entrySheet, heading)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(subject), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { reconcilePrescriptions };
