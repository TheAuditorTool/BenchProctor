// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");
const Router = require("@koa/router");

const scheduleReservations = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const entry = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = entry.value;
  const contentItem = parseFloat(String(data));
  vm.compileFunction(String(contentItem))();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reservations/schedule/:id", scheduleReservations);
module.exports = router;
