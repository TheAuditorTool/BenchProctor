// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const Router = require("@koa/router");

const finalizeSegments = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const page = [];
  page.push(String(userInput));
  const data = page.join("");
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

const router = new Router();
router.post("/finalize", finalizeSegments);
module.exports = router;
