// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

const confirmVehicles = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const data = Buffer.from(userInput, "hex").toString();
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.CORE_SCHEMA });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

module.exports = { confirmVehicles };
