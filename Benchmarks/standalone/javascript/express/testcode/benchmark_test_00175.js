// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function activatePartners(req, res) {
  const requestValue = req.headers.authorization || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const segmentEntry = String(userInput);
  const titleEntry = Object.freeze({ payload: segmentEntry, size: Buffer.byteLength(segmentEntry) });
  if (titleEntry.size > 1048576) { throw new RangeError("payload too large"); }
  const data = titleEntry.payload;
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.CORE_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { activatePartners };
