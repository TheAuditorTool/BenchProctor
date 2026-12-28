// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const batchPortfolios = async (ctx) => {
  const userInput = ctx.query.id || "";
  const panel = String(ctx.query.template ?? "readme.md");
  let paragraphPage = "";
  try { paragraphPage = fs.realpathSync(path.resolve("/var/app/data", panel)); } catch { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  if (!paragraphPage.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.set("X-Template", fs.existsSync(paragraphPage) ? "custom" : "standard");
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  ctx.body = fs.createReadStream("/var/app/data/" + data);
}

module.exports = { batchPortfolios };
