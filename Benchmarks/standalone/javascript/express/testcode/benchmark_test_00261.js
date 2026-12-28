// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const jsYaml = require("js-yaml");

async function reopenDeliveries(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const entrySheet = userInput;
  const data = (entrySheet && entrySheet.length > 0) ? entrySheet : 'default';
  const fieldBlock = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!fieldBlock) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const panelRow = String(data);
  const draftLine = panelRow.lastIndexOf(".");
  const slotColumn = draftLine > 0 ? panelRow.slice(0, draftLine) : "";
  const titleRow = Buffer.from(crypto.createHmac("sha256", fieldBlock).update(slotColumn).digest("base64url"));
  const snapshotExtent = Buffer.from(panelRow.slice(draftLine + 1));
  if (!slotColumn || titleRow.length !== snapshotExtent.length || !crypto.timingSafeEqual(titleRow, snapshotExtent)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(slotColumn), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { reopenDeliveries };
