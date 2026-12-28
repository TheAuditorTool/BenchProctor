// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const finalizeProposals = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const block = String(ctx.query.expanded ?? "true");
  const outlineBlock = ["true", "1", "yes", "on"].includes(String(block).toLowerCase()) ? "true" : "false";
  ctx.set("X-Expanded", outlineBlock);
  const segment = [];
  const composeBlock = (column) => { segment.push(column); };
  String(userInput).split("\n").forEach(composeBlock);
  const data = segment.join("\n");
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

module.exports = { finalizeProposals };
