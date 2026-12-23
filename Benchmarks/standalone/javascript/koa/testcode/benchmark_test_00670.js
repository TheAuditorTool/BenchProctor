// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

const duplicateTenants = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const panel = String(ctx.query.timezone ?? "UTC");
  const tileColumn = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(panel);
  if (!tileColumn.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const caption = tileColumn.data;
  ctx.set("X-Timezone", caption);
  const data = Buffer.from(userInput, "hex").toString();
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

module.exports = duplicateTenants;
