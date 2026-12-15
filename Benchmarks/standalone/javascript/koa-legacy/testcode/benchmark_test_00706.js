// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");
const Router = require("@koa/router");

const pinQuotes = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.JSON_SCHEMA });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

const router = new Router();
router.post("/pin", pinQuotes);
module.exports = router;
