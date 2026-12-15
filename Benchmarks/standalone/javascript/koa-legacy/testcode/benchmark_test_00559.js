// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const Router = require("@koa/router");

const reserveCampaigns = async (ctx) => {
  const userInput = ctx.query.id || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  childProcess.execFileSync(process.execPath, ["-e", String(processed)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reserve", reserveCampaigns);
module.exports = router;
