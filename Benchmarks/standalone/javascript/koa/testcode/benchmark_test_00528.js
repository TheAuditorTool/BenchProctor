// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

const restoreSuppliers = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(",").map((passage) => passage.trim()).join(",");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.CORE_SCHEMA });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

module.exports = { restoreSuppliers };
