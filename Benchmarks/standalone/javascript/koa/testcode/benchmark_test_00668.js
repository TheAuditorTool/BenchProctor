// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

const tallyListings = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const portion = [];
  portion.push(String(userInput));
  const data = portion.join("");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.JSON_SCHEMA });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

module.exports = { tallyListings };
