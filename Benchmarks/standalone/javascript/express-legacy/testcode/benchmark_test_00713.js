// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");

async function resumeReturns(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((listing) => listing.length > 0)[0] ?? "";
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { resumeReturns };
