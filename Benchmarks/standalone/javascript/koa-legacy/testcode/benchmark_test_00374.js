// SPDX-License-Identifier: Apache-2.0

const activateKits = async (ctx) => {
  const userInput = ctx.request.body || "";
  const topic = String(ctx.query.session ?? "");
  if (topic) {
    ctx.append("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(topic)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const captionBlock = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = captionBlock.value;
  ctx.append("Set-Cookie", "sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

module.exports = activateKits;
