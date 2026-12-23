// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const scheduleFleets = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const title = [];
  title.push(String(userInput));
  const data = title.join("");
  if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/schedule/:id", scheduleFleets);
module.exports = router;
