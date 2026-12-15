// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const Router = require("@koa/router");

const trackClaims = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

const router = new Router();
router.post("/claims/track", trackClaims);
module.exports = router;
