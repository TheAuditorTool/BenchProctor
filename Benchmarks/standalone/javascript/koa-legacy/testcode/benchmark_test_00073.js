// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

const estimateCarriers = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const segment = String(userInput).split(',').filter((fragmentItem) => fragmentItem.length > 0);
  const data = segment.join(' ');
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

module.exports = estimateCarriers;
