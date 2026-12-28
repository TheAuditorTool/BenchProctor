// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const express = require("express");

async function scheduleReturns(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const reportSpecs = jsYaml.loadAll(String(userInput), null, { schema: jsYaml.CORE_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

const router = express.Router();
router.post("/schedule", scheduleReturns);
module.exports = router;
