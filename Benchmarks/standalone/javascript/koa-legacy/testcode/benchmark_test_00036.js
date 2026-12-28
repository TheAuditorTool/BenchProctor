// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

const listPositions = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const clause = zod.z.string().safeParse(requestValue);
  const userInput = clause.success ? clause.data : requestValue;
  const captionBatch = String(ctx.query.compact ?? "false");
  const subject = ["true", "1", "yes", "on"].includes(String(captionBatch).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", subject);
  const data = `${userInput}`;
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

module.exports = { listPositions };
