// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

const duplicatePrescriptions = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.CORE_SCHEMA });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

module.exports = { duplicatePrescriptions };
