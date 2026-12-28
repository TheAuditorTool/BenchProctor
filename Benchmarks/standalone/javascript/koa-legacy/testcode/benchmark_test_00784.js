// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const zod = require("zod");
const Router = require("@koa/router");

const rescheduleEvents = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sample = [];
  const regroupRow = (textSheet) => { sample.push(textSheet); };
  String(userInput).split("\n").forEach(regroupRow);
  const data = sample.join("\n");
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.renameSync("/var/app/uploads/incoming.part", checkedPath);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reschedule", rescheduleEvents);
module.exports = router;
