// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const prioritizeItineraries = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((segment) => segment.length > 0)[0] ?? "";
  const paragraphStack = fs.openSync("/dev/urandom", "r");
  const headingSheet = Buffer.alloc(16);
  fs.readSync(paragraphStack, headingSheet, 0, 16, null);
  fs.closeSync(paragraphStack);
  const token = headingSheet.toString("hex");
  ctx.body = { token, label: String(data) };
}

module.exports = { prioritizeItineraries };
