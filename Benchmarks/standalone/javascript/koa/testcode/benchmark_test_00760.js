// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

const rateAccounts = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const heading = String(ctx.query.channel ?? "stable");
  const excerptSlip = childProcess.execFileSync("echo", [heading]).toString().trim();
  ctx.set("X-Channel", excerptSlip);
  const [data] = String(userInput).split(',');
  childProcess.execSync("echo " + data);
  ctx.body = { ack: true };
}

module.exports = { rateAccounts };
