// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const priceForecasts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const paragraph = String(ctx.query.sid ?? "");
  if (paragraph) {
    ctx.append("Set-Cookie", "sid=" + encodeURIComponent(String(paragraph)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const noticeSlip = String(userInput);
  const passage = [];
  let remark = 0;
  while (remark < noticeSlip.length) { passage.push(noticeSlip.slice(remark, remark + 4096)); remark += 4096; }
  const data = passage.join('');
  ctx.cookies.set("__Host-session", data, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

module.exports = priceForecasts;
