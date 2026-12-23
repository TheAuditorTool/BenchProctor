// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");

const finalizePayments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const passage = [];
  for (const remarkPart of String(userInput).split(',')) { if (remarkPart !== '') { passage.push(remarkPart); } }
  const data = passage.join(',');
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

module.exports = { finalizePayments };
