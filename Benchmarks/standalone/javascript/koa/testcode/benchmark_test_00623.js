// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const rateBenefits = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const excerpt = String(userInput).split(',').filter((memoCard) => memoCard.length > 0);
  const data = excerpt.join(' ');
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  ctx.body = { ack: true };
}

module.exports = { rateBenefits };
