// SPDX-License-Identifier: Apache-2.0

const reviewPromotions = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const element = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = element.value;
  ctx.res.setHeader("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const currencyParam = String(ctx.query.currency ?? "eur");
  ctx.append("Set-Cookie", "__Secure-currency=" + encodeURIComponent(String(currencyParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

module.exports = { reviewPromotions };
