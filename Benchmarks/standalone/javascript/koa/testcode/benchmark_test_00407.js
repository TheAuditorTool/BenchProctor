// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const finalizeLeads = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  if (totalCents !== quantity * 1999) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  ctx.body = { quantity, totalCents }; return;
}

const router = new Router();
router.post("/leads/finalize", finalizeLeads);
module.exports = router;
