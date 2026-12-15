// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const holdItineraries = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const quantity = parseInt(String(data), 10);
  if (!(quantity * 1999 >= -2147483648 && quantity * 1999 <= 2147483647)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(quantity * 1999, 4);
  ctx.body = { record: record.toString("hex") }; return;
}

const router = new Router();
router.post("/itineraries/hold", holdItineraries);
module.exports = router;
