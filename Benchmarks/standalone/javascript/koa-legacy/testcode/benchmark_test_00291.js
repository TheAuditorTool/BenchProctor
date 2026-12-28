// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const finalizeDevices = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sheet = String(userInput);
  const remarkItem = [];
  let title = 0;
  while (title < sheet.length) { remarkItem.push(sheet.slice(title, title + 4096)); title += 4096; }
  const data = remarkItem.join('');
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  const city = String(profile?.address?.city ?? "").toUpperCase();
  ctx.body = { city }; return;
}

const router = new Router();
router.post("/devices/finalize", finalizeDevices);
module.exports = router;
