// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");

const publishTimesheets = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const tilePart = JSON.parse(data);
  nodeSerialize.serialize(tilePart);
  ctx.body = { ack: true };
}

module.exports = { publishTimesheets };
