// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const joi = require("joi");

const transferVenues = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(data)).hostname, () => probe.close());
  ctx.body = { ack: true };
}

module.exports = { transferVenues };
