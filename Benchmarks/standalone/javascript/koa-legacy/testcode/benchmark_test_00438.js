// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");
const Router = require("@koa/router");

const prioritizeFulfillments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const titlePage = String(userInput);
  let data;
  switch (titlePage.startsWith('{') ? 'json' : 'text') {
    case 'json': data = titlePage.normalize('NFC'); break;
    default: data = titlePage; break;
  }
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.JSON_SCHEMA });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

const router = new Router();
router.post("/fulfillments/prioritize", prioritizeFulfillments);
module.exports = router;
