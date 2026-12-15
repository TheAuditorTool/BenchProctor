// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const reschedulePickups = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const pageParam = String(ctx.query.page ?? "1");
  const _pageSchema = joi.string().pattern(/^[0-9]{1,4}$/).required();
  const { error: _pageError, value: _pageValue } = _pageSchema.validate(pageParam);
  if (_pageError) { ctx.status = 400; ctx.body = { error: "invalid page" }; return; }
  const pageNumber = _pageValue;
  ctx.set("X-Page", pageNumber);
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(userInput));
  ctx.body = { ack: true };
}

module.exports = { reschedulePickups };
