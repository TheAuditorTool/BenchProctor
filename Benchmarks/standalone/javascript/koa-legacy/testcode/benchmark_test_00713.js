// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const joi = require("joi");

const submitRatings = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const outlineCard = String(ctx.query.chapter ?? "intro");
  const notice = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(outlineCard));
  ctx.set("X-Chapter", notice);
  const tile = String(userInput).split(',').filter((sample) => sample.length > 0);
  const data = tile.join(' ');
  net.connect(80, new URL(String(data)).hostname);
  ctx.body = { ack: true };
}

module.exports = { submitRatings };
