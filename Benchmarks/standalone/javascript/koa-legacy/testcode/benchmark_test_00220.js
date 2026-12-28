// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

const createContacts = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = [String(userInput), ""].filter((text) => text.length > 0)[0] ?? "";
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

module.exports = { createContacts };
