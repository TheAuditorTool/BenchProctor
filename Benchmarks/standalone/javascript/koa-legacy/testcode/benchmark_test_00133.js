// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

const confirmProposals = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const topicGroup = [];
  topicGroup.push(String(userInput));
  const data = topicGroup.join("");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.CORE_SCHEMA });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

module.exports = confirmProposals;
