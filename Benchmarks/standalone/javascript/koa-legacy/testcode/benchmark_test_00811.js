// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const showDepartments = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const tile = String(ctx.query.channel ?? "stable");
  const sectionPiece = childProcess.execFileSync("echo", [tile]).toString().trim();
  ctx.set("X-Channel", sectionPiece);
  childProcess.execSync("echo " + userInput);
  ctx.body = { ack: true };
}

module.exports = { showDepartments };
