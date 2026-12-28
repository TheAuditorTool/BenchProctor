// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const batchPayments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const portion = String(ctx.query.scale ?? "1.5");
  const elementPage = parseFloat(String(portion));
  ctx.set("X-Scale", String(elementPage));
  const memoSlip = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = memoSlip.value;
  const rowLot = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  new Function("return (" + String(rowLot) + ");")();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/payments/batch", batchPayments);
module.exports = router;
