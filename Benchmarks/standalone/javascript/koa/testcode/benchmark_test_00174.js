// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const Router = require("@koa/router");

const trackAgreements = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const cell = zod.z.string().safeParse(requestValue);
  const userInput = cell.success ? cell.data : requestValue;
  const sampleBlock = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = sampleBlock.value;
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/track", trackAgreements);
module.exports = router;
