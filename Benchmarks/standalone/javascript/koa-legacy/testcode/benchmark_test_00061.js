// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

const rateArticles = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = [String(userInput), ""].filter((postingField) => postingField.length > 0)[0] ?? "";
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.JSON_SCHEMA });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

module.exports = { rateArticles };
