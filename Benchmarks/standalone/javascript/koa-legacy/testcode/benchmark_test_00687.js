// SPDX-License-Identifier: Apache-2.0

const splitQuotes = async (ctx) => {
  const userInput = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const segment = String(userInput).split(',').filter((draftLeaf) => draftLeaf.length > 0);
  const data = segment.join(' ');
  ctx.respond = false;
  ctx.res.writeHead(200, { "Set-Cookie": "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true }));
  ctx.body = { ack: true };
}

module.exports = { splitQuotes };
