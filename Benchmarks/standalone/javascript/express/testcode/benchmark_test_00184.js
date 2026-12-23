// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const express = require("express");

async function closeVisits(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const quote = String(userInput);
  let data;
  switch (quote.startsWith('{') ? 'json' : 'text') {
    case 'json': data = quote.normalize('NFC'); break;
    default: data = quote; break;
  }
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

const router = express.Router();
router.post("/close", closeVisits);
module.exports = router;
