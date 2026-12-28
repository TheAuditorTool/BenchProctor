// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const jsYaml = require("js-yaml");
const Router = require("@koa/router");

const pauseLeads = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.JSON_SCHEMA });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

const router = new Router();
router.post("/leads/pause", pauseLeads);
module.exports = router;
