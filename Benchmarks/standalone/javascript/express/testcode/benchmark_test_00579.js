// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function closeJobs(req, res) {
  const requestValue = req.headers.authorization || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const pageExtent = [];
  for (const segmentCard of String(userInput).split(',')) { if (segmentCard !== '') { pageExtent.push(segmentCard); } }
  const data = pageExtent.join(',');
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { closeJobs };
