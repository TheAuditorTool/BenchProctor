// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const unlockReturns = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  ctx.body = fileContent;
}

const router = new Router();
router.post("/unlock", unlockReturns);
module.exports = router;
