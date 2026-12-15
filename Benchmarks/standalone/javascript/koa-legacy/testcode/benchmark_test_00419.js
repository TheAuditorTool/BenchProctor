// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const suspendRewards = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  new Function("return (" + String(processed) + ");")();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/rewards/suspend", suspendRewards);
module.exports = router;
