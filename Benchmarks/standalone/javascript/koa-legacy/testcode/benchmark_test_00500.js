// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const reschedulePromotions = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const remark = userInput;
  const data = (remark && remark.length > 0) ? remark : 'default';
  const partSlip = parseFloat(String(data));
  ctx.session.data = String(partSlip);
  ctx.body = { ack: true };
}

module.exports = { reschedulePromotions };
