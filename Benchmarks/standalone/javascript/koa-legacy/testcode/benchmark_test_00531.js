// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const rateUnits = async (ctx) => {
  const userInput = ctx.request.body || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  ctx.session.data = String(processed);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/rate", rateUnits);
module.exports = router;
