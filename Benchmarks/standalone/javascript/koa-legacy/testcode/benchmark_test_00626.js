// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const Router = require("@koa/router");

const lockInspections = async (ctx) => {
  const userInput = ctx.query.id || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  ctx.body = fileContent;
}

const router = new Router();
router.post("/lock", lockInspections);
module.exports = router;
