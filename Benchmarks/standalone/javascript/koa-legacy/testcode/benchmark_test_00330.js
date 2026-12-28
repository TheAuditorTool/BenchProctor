// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const Router = require("@koa/router");

const summarizeDepartments = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const clause = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = clause.value;
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

const router = new Router();
router.post("/departments/summarize", summarizeDepartments);
module.exports = router;
