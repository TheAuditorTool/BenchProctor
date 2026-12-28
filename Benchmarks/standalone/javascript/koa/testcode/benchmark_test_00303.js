// SPDX-License-Identifier: Apache-2.0

const notifySegments = async (ctx) => {
  const userInput = ctx.request.body || "";
  const tokenParam = String(ctx.query.token ?? "");
  if (tokenParam) {
    ctx.append("Set-Cookie", "token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const remark = String(userInput);
  const recordBatch = Object.freeze({ payload: remark, size: Buffer.byteLength(remark) });
  if (recordBatch.size > 1048576) { throw new RangeError("payload too large"); }
  const data = recordBatch.payload;
  const { stringifySetCookie } = require("cookie");
  ctx.append(
    "Set-Cookie",
    stringifySetCookie({ name: "sid", value: String(data), path: "/", httpOnly: true, sameSite: "strict" }),
  );
  ctx.body = { ack: true };
}

module.exports = { notifySegments };
