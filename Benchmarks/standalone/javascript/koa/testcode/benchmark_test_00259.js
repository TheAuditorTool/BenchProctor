// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const joi = require("joi");

const reviewPrices = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const summary = String(ctx.query.topic ?? "start");
  const remarkStack = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(summary));
  ctx.set("X-Topic", remarkStack);
  const panel = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = panel.value;
  const extent = dgram.createSocket("udp4");
  extent.send("ping", 514, new URL(String(data)).hostname, () => extent.close());
  ctx.body = { ack: true };
}

module.exports = reviewPrices;
