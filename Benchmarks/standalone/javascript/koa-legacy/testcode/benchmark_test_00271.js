// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

const holdOrders = async (ctx) => {
  const userInput = ctx.request.body || "";
  const clause = String(userInput);
  let data;
  switch (clause.startsWith('{') ? 'json' : 'text') {
    case 'json': data = clause.normalize('NFC'); break;
    default: data = clause; break;
  }
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

module.exports = { holdOrders };
