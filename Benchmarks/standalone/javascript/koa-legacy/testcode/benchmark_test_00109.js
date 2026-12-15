// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const Router = require("@koa/router");

const batchShipments = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const data = `${userInput}`;
  const fingerprint = crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(String(data)).digest("hex");
  ctx.body = { fingerprint }; return;
}

const router = new Router();
router.post("/batch", batchShipments);
module.exports = router;
