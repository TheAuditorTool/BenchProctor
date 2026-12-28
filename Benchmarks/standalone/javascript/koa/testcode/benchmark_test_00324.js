// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const reviewLoans = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const subject = String(ctx.query.archived ?? "false");
  const sampleLeaf = ["true", "1", "yes", "on"].includes(String(subject).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", sampleLeaf);
  const [data] = String(userInput).split(',');
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { reviewLoans };
