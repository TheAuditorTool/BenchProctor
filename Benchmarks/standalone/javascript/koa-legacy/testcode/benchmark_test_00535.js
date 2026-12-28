// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const Router = require("@koa/router");

const showPortfolios = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (renderFailure) { data = userInput; }
  const fingerprint = crypto.hash("sha256", String(data));
  ctx.body = { fingerprint }; return;
}

const router = new Router();
router.post("/show", showPortfolios);
module.exports = router;
