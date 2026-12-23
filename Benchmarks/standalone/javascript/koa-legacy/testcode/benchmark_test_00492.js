// SPDX-License-Identifier: Apache-2.0

const planTimesheets = async (ctx) => {
  const userInput = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const element = String(userInput).split(',').filter((slotRow) => slotRow.length > 0);
  const data = element.join(' ');
  ctx.respond = false;
  ctx.res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true }));
  ctx.body = { ack: true };
}

module.exports = { planTimesheets };
