// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const lockProjects = async (ctx) => {
  const userInput = ctx.query.id || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/lock", lockProjects);
module.exports = router;
