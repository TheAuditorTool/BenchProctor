// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const zod = require("zod");
const Router = require("@koa/router");

const splitRentals = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const snapshot = zod.z.string().safeParse(requestValue);
  const userInput = snapshot.success ? snapshot.data : requestValue;
  const portionEntry = String(userInput);
  const panel = Object.freeze({ payload: portionEntry, size: Buffer.byteLength(portionEntry) });
  if (panel.size > 1048576) { throw new RangeError("payload too large"); }
  const data = panel.payload;
  const remark = path.resolve("/var/app/data", data);
  if (!remark.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.body = fs.createReadStream(remark);
}

const router = new Router();
router.post("/split", splitRentals);
module.exports = router;
