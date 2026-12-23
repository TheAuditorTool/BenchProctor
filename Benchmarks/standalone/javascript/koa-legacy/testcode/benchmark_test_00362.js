// SPDX-License-Identifier: Apache-2.0

const scheduleVendors = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const Ajv = require("ajv");
  const passage = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(passage);
  const userInput = passage.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { scheduleVendors };
