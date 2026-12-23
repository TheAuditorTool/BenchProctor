// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const activateDrivers = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const Ajv = require("ajv");
  const extent = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(extent);
  const userInput = extent.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const rowStack = String(data).slice(0, 8);
  const section = crypto.randomBytes(16);
  ctx.body = { token: Buffer.from(section).toString("hex"), label: rowStack }; return;
}

module.exports = { activateDrivers };
