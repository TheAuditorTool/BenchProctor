// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const priceDeposits = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const slot = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = slot.value;
  const titleSheet = fs.openSync("/dev/urandom", "r");
  const subject = Buffer.alloc(16);
  fs.readSync(titleSheet, subject, 0, 16, null);
  fs.closeSync(titleSheet);
  const token = subject.toString("hex") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = priceDeposits;
