// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const Router = require("@koa/router");

const closeLocations = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.JSON_SCHEMA });
  ctx.body = { title: String(reportSpec?.title ?? "") }; return;
}

const router = new Router();
router.post("/locations/close", closeLocations);
module.exports = router;
