// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const splitTerms = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const data = [String(userInput), ""].filter((chunk) => chunk.length > 0)[0] ?? "";
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  ctx.body = { total }; return;
}

const router = new Router();
router.post("/split", splitTerms);
module.exports = router;
