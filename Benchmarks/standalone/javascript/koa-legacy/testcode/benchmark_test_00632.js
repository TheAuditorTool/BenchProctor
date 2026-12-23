// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const trackPickups = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const record = planQuotas.get(String(data));
  if (!record) { ctx.status = 404; ctx.body = { error: "unknown plan" }; return; }
  const { quota } = record;
  ctx.body = { quota }; return;
}

const router = new Router();
router.post("/track", trackPickups);
module.exports = router;
