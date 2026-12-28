// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const estimateTimesheets = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const posting = String(userInput).split(',').filter((pieceColumn) => pieceColumn.length > 0);
  const data = posting.join(' ');
  const subject = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(subject));
  ctx.body = { ack: true };
}

module.exports = { estimateTimesheets };
