// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

const transferExpenses = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(userInput), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

module.exports = { transferExpenses };
