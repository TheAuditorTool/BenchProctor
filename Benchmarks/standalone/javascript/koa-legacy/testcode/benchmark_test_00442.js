// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

const createWarehouses = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const entry = String(ctx.query.expanded ?? "true");
  const blockLeaf = ["true", "1", "yes", "on"].includes(String(entry).toLowerCase()) ? "true" : "false";
  ctx.set("X-Expanded", blockLeaf);
  const paragraph = [];
  const collectBlock = (card) => { paragraph.push(card); };
  String(userInput).split("\n").forEach(collectBlock);
  const data = paragraph.join("\n");
  vm.compileFunction(String(data))();
  ctx.body = { ack: true };
}

module.exports = createWarehouses;
