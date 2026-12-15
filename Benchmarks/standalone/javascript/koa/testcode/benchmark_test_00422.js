// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const reconcileAgreements = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  ctx.body = fileContent;
}

const router = new Router();
router.post("/reconcile", reconcileAgreements);
module.exports = router;
