// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const notifyVehicles = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const axios = require("axios");
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/notify", notifyVehicles);
module.exports = router;
