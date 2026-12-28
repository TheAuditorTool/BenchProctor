// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const confirmInvoices = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  childProcess.execSync("echo " + data);
  ctx.body = { ack: true };
}

module.exports = { confirmInvoices };
