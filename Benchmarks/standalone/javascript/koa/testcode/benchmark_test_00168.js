// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const createPositions = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const content = String(ctx.query.expanded ?? "true");
  const elementPart = ["true", "1", "yes", "on"].includes(String(content).toLowerCase()) ? "true" : "false";
  ctx.set("X-Expanded", elementPart);
  const column = [];
  const convertLot = (partCard) => { column.push(partCard); };
  String(userInput).split("\n").forEach(convertLot);
  const data = column.join("\n");
  const extentPanel = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  childProcess.execFileSync(process.execPath, ["-e", String(extentPanel)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

module.exports = { createPositions };
