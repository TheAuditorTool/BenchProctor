// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");
const Router = require("@koa/router");

const scheduleRefunds = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = String(userInput).split(",").map((remark) => remark.trim()).join(",");
  const fingerprint = zlib.crc32(String(data)).toString(16);
  ctx.body = { fingerprint }; return;
}

const router = new Router();
router.post("/schedule", scheduleRefunds);
module.exports = router;
