// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

const BenchmarkTest00315 = async (ctx) => {
  const userInput = ctx.request.body || "";
  const reportSpec = jsYaml.load(String(userInput), { schema: jsYaml.JSON_SCHEMA });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

module.exports = { BenchmarkTest00315 };
