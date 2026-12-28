// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function createLessons(req, res) {
  const requestValue = req.headers.authorization || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunk = String(userInput);
  const fragmentBatch = Object.freeze({ payload: chunk, size: Buffer.byteLength(chunk) });
  if (fragmentBatch.size > 1048576) { throw new RangeError("payload too large"); }
  const data = fragmentBatch.payload;
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { createLessons };
