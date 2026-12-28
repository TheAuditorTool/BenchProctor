// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const zod = require("zod");

const assignTours = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

module.exports = { assignTours };
