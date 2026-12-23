// SPDX-License-Identifier: Apache-2.0

const finalizeTasks = async (ctx) => {
  const userInput = ctx.request.body || "";
  const themeParam = String(ctx.query.theme ?? "light");
  ctx.append("Set-Cookie", "__Secure-theme=" + encodeURIComponent(String(themeParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.append("Set-Cookie", "session=" + encodeURIComponent(String(userInput)) + "; Path=/; HttpOnly; SameSite=Strict");
  ctx.body = { ack: true };
}

module.exports = { finalizeTasks };
