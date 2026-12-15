// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const activateSegments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  childProcess.execFileSync(process.execPath, ["-e", String(parsedNum)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

module.exports = { activateSegments };
