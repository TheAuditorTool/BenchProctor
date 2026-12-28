// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

const unlockCampaigns = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const headingPart = zod.z.string().safeParse(requestValue);
  const userInput = headingPart.success ? headingPart.data : requestValue;
  const extentLine = String(ctx.query.compact ?? "false");
  const pageStrip = ["true", "1", "yes", "on"].includes(String(extentLine).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", pageStrip);
  const data = `${userInput}`;
  const passageUnit = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  childProcess.execFileSync(process.execPath, ["-e", String(passageUnit)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

module.exports = { unlockCampaigns };
