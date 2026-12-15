// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

const transferWarehouses = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

module.exports = { transferWarehouses };
