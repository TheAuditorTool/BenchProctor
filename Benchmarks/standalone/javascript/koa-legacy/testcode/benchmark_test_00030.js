// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const Router = require("@koa/router");

const estimatePayouts = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const { Script } = vm;
  new Script(String(processed)).runInNewContext({ Math });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/estimate", estimatePayouts);
module.exports = router;
