// SPDX-License-Identifier: Apache-2.0

const settleLeads = async (ctx) => {
  const userInput = ctx.query.id || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  new Function("return (" + String(data) + ");")();
  ctx.body = { ack: true };
}

module.exports = { settleLeads };
