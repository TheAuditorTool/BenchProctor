// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const finalizeAppointments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  fs.appendFileSync("report.csv", data + ",ok\n");
  ctx.body = { status: "ok" };
}

module.exports = { finalizeAppointments };
