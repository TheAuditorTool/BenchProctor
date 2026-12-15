// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const Router = require("@koa/router");

const activateVenues = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.writeFileSync(checkedPath, "data");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/activate", activateVenues);
module.exports = router;
