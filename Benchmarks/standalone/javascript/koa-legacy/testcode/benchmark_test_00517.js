// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const Router = require("@koa/router");

const lockLocations = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  fs.writeFileSync("/var/uploads/" + data, "data");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/locations/lock", lockLocations);
module.exports = router;
