// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const Router = require("@koa/router");

const scheduleProjects = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const data = Buffer.from(userInput, "hex").toString();
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }; return;
}

const router = new Router();
router.post("/projects/schedule", scheduleProjects);
module.exports = router;
