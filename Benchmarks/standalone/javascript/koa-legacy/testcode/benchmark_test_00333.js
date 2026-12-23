// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const pauseInvoices = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const data = String(userInput).split(",").map((extent) => extent.trim()).join(",");
  const lodash = require("lodash");
  const sentenceStrip = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...sentenceStrip]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/invoices/pause", pauseInvoices);
module.exports = router;
