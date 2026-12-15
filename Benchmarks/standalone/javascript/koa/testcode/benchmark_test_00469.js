// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

const splitReservations = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

module.exports = { splitReservations };
