// SPDX-License-Identifier: Apache-2.0

const summarizePickups = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  ctx.respond = false;
  ctx.res.writeHead(200, { "Set-Cookie": "__Secure-token=" + encodeURIComponent(String(userInput)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true }));
  ctx.body = { ack: true };
}

module.exports = { summarizePickups };
