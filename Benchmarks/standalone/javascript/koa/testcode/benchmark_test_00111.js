// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const trackProjects = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const lodash = require("lodash");
  const piece = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...piece]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/projects/track", trackProjects);
module.exports = router;
