// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const joi = require("joi");
const Router = require("@koa/router");

const submitBudgets = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.JSON_SCHEMA });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

const router = new Router();
router.post("/budgets/submit", submitBudgets);
module.exports = router;
