// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const suspendRatings = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  fs.appendFileSync("report.csv", data + ",ok\n");
  ctx.body = { status: "ok" };
}

const router = new Router();
router.post("/ratings/suspend", suspendRatings);
module.exports = router;
