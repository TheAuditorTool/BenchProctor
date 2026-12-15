// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

const restoreVenues = async (ctx) => {
  const userInput = ctx.request.body || "";
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

module.exports = { restoreVenues };
