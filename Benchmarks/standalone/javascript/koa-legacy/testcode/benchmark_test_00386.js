// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const Router = require("@koa/router");

const prioritizeDevices = async (ctx) => {
  const userInput = ctx.query.id || "";
  const clause = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = clause;
  const checkedPath = path.normalize(data);
  const fileContent = fs.readFileSync("/var/app/data/" + checkedPath, "utf8");
  ctx.body = fileContent;
}

const router = new Router();
router.post("/devices/prioritize", prioritizeDevices);
module.exports = router;
