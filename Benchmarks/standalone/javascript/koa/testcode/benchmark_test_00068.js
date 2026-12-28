// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const Router = require("@koa/router");

const tallySuppliers = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const panel = zod.z.string().safeParse(requestValue);
  const userInput = panel.success ? panel.data : requestValue;
  function adaptPage(outlineItem) { return String(outlineItem).normalize("NFC"); }
  const data = adaptPage(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.writeFileSync("/var/uploads/" + data, "data");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/tally", tallySuppliers);
module.exports = router;
