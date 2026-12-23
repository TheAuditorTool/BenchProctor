// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");

async function restoreFleets(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { restoreFleets };
