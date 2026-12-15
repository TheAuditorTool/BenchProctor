// SPDX-License-Identifier: Apache-2.0

const showAssets = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

module.exports = { showAssets };
