// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");

async function validateCheckpoint(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const snippet = joi.string().validate(requestValue).value;
  const inquiry = snippet != null ? snippet : '';
  const reportSpec = jsYaml.load(String(inquiry), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { validateCheckpoint };
