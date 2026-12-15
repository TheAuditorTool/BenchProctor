// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const reconcileEnrollments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  childProcess.execSync("echo " + userInput);
  ctx.body = { ack: true };
}

module.exports = { reconcileEnrollments };
