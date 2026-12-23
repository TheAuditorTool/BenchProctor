// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const rankAllocations = async (ctx) => {
  const userInput = ctx.query.id || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const cell = String(data);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

const router = new Router();
router.post("/rank", rankAllocations);
module.exports = router;
