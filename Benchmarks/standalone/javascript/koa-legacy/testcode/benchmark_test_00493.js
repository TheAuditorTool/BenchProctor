// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

const finalizeLessons = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const _record = JSON.parse(data);
  nodeSerialize.serialize(_record);
  ctx.body = { ack: true };
}

module.exports = { finalizeLessons };
