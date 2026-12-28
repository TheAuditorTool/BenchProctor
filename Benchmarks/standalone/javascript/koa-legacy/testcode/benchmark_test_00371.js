// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const reserveMilestones = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const excerpt = String(data).slice(0, 8);
  const rowSlip = crypto.randomBytes(16);
  ctx.body = { token: Buffer.from(rowSlip).toString("hex"), label: excerpt }; return;
}

module.exports = { reserveMilestones };
