// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const Router = require("@koa/router");

const splitPrograms = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const contentRecord = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9_.%]+$/.test(contentRecord)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", contentRecord);
  function adaptStack(pageTile) { return String(pageTile).normalize("NFC"); }
  const data = adaptStack(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/programs/split", splitPrograms);
module.exports = router;
