// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

const batchTenants = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.CORE_SCHEMA });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

module.exports = { batchTenants };
