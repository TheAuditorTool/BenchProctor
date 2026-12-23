// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const rescheduleCustomers = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((column) => column.length > 0)[0] ?? "";
  const fingerprint = crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(String(data)).digest("hex");
  ctx.body = { fingerprint }; return;
}

module.exports = { rescheduleCustomers };
