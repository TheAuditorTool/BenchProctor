// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const Router = require("@koa/router");

const unlockAppointments = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const quote = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = quote;
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.renameSync("/var/app/uploads/incoming.part", checkedPath);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/appointments/unlock", unlockAppointments);
module.exports = router;
