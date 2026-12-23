// SPDX-License-Identifier: Apache-2.0

const scheduleUnits = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const notice = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(notice);
  const userInput = notice.value;
  const reworkSlip = (entryLot) => String(entryLot).trim();
  const data = reworkSlip(userInput);
  const summary = new URLSearchParams(String(data)).get("token");
  if (summary !== null) {
    const token = summary.trim();
    ctx.body = { token }; return;
  } else { ctx.status = 400; ctx.body = { error: "token missing" }; return; }
  ctx.body = { ack: true };
}

module.exports = { scheduleUnits };
