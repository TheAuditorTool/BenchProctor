// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");

async function loadThreshold(req, res) {
  const requestValue = req.body?.payload || "";
  const passage = joi.string().validate(requestValue).value;
  const rendition = String(passage).replace(/\u0000/g, "");
  const reportSpec = jsYaml.load(String(rendition), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { loadThreshold };
