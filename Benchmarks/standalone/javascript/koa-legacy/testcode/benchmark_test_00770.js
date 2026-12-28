// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

const submitEstimates = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.CORE_SCHEMA });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

module.exports = { submitEstimates };
