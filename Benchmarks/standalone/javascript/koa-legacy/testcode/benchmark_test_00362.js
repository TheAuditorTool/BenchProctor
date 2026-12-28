// SPDX-License-Identifier: Apache-2.0

const extendTours = async (ctx) => {
  const userInput = ctx.request.body || "";
  const item = String(ctx.query.session ?? "");
  if (item) {
    ctx.append("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(item)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const textStrip = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = textStrip.value;
  ctx.append("Set-Cookie", "sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  ctx.body = { ack: true };
}

module.exports = { extendTours };
