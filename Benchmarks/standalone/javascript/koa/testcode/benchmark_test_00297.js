// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");

const splitPositions = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.CORE_SCHEMA });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

module.exports = { splitPositions };
