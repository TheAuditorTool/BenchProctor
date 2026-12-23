// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const joi = require("joi");
const Router = require("@koa/router");

const pauseAppointments = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function laySlip(sheet) { return String(sheet).normalize("NFC"); }
  const data = laySlip(userInput);
  const memoGroup = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: excerpt, value: element } = memoGroup.validate(data);
  if (excerpt) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  console.info("user action: " + String(element));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/appointments/pause/:id", pauseAppointments);
module.exports = router;
