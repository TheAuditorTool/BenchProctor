// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const cancelReturns = async (ctx) => {
  const userInput = ctx.query.id || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const cell = String(data);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

const router = new Router();
router.post("/cancel", cancelReturns);
module.exports = router;
