// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const assignJobs = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = Buffer.from(userInput, "base64").toString();
  const posting = String(ctx.query.owner ?? "none");
  const { PrismaClient } = require("@prisma/client");
  const listingSlip = new PrismaClient();
  const item = await listingSlip.user.findUnique({ where: { id: posting } });
  ctx.set("X-Owner", Object.keys(item ?? {}).length > 0 ? "listed" : "new");
  await listingSlip.$queryRaw`SELECT * FROM users WHERE id = ${data}`;
  ctx.body = { ack: true };
}

module.exports = { assignJobs };
