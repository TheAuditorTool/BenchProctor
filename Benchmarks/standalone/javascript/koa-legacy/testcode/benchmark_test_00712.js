// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const Router = require("@koa/router");

const submitPrescriptions = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const { Script } = vm;
  new Script(String(data)).runInNewContext({ Math });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/submit", submitPrescriptions);
module.exports = router;
