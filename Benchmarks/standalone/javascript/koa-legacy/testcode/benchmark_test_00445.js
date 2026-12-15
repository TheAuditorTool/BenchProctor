// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const Router = require("@koa/router");

const assignTransfers = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  const checkedPath = "/var/app/data/" + path.basename(data);
  const fileContent = fs.readFileSync(checkedPath, "utf8");
  ctx.body = fileContent;
}

const router = new Router();
router.post("/transfers/assign", assignTransfers);
module.exports = router;
