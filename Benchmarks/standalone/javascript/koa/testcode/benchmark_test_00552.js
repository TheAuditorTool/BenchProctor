// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const holdVenues = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const column = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = column.value;
  const slotPage = fs.openSync("/dev/urandom", "r");
  const piece = Buffer.alloc(12);
  fs.readSync(slotPage, piece, 0, 12, null);
  fs.closeSync(slotPage);
  const token = piece.toString("base64url") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { holdVenues };
