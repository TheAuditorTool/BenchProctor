// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

const publishLoans = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const data = userInput != null ? userInput : '';
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

module.exports = { publishLoans };
