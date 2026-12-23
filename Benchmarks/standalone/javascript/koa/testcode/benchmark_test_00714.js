// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

const splitCarriers = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const caption = String(ctx.query.timezone ?? "UTC");
  const sheetCard = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(caption);
  if (!sheetCard.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const page = sheetCard.data;
  ctx.set("X-Timezone", page);
  const data = Buffer.from(userInput, "hex").toString();
  if (!/^[a-zA-Z0-9_.%]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

module.exports = { splitCarriers };
