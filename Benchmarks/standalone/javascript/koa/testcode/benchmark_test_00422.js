// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const finalizeParcels = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const block = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = block.value;
  const lodash = require("lodash");
  const fieldCard = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...fieldCard]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { finalizeParcels };
