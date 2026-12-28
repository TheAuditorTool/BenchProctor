// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const zod = require("zod");

const suspendProjects = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const slotPage = zod.z.string().safeParse(requestValue);
  const userInput = slotPage.success ? slotPage.data : requestValue;
  const tileRecord = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = tileRecord.value;
  let blockItem = "";
  try { blockItem = fs.realpathSync(path.resolve("/var/app/data", data)); } catch { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  if (!blockItem.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  fs.copyFileSync(blockItem, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

module.exports = { suspendProjects };
