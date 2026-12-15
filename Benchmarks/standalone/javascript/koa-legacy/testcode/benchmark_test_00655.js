// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const transferAppointments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  ctx.body = fs.createReadStream("/var/app/data/" + data);
}

module.exports = { transferAppointments };
