// SPDX-License-Identifier: Apache-2.0

const reopenWarehouses = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const data = `${userInput}`;
  ctx.respond = false;
  ctx.res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true }));
  ctx.body = { ack: true };
}

module.exports = reopenWarehouses;
