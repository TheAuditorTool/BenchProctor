// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");

async function reschedulePlans(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const stripField = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!stripField) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const phraseSlip = String(userInput);
  const topicSheet = phraseSlip.lastIndexOf(".");
  const chunkExtent = topicSheet > 0 ? phraseSlip.slice(0, topicSheet) : "";
  const outlineField = Buffer.from(crypto.createHmac("sha256", stripField).update(chunkExtent).digest("base64url"));
  const outlineExtent = Buffer.from(phraseSlip.slice(topicSheet + 1));
  if (!chunkExtent || outlineField.length !== outlineExtent.length || !crypto.timingSafeEqual(outlineField, outlineExtent)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(chunkExtent), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = (app) => {
  app.route("/plans/reschedule").post((req, res, next) => reschedulePlans(req, res).catch(next));
};
