// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const Router = require("@koa/router");

const settleLots = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const topic = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9_.%]+$/.test(topic)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", topic);
  const fragmentField = [];
  for (const strip of String(userInput).split(',')) { if (strip !== '') { fragmentField.push(strip); } }
  const data = fragmentField.join(',');
  childProcess.execFile("ls", ["-l", "--", String(data)], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/settle", settleLots);
module.exports = router;
