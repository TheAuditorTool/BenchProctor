// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const archiveRentals = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const field = String(userInput);
  const summaryExtent = [];
  let paragraph = 0;
  while (paragraph < field.length) { summaryExtent.push(field.slice(paragraph, paragraph + 4096)); paragraph += 4096; }
  const data = summaryExtent.join('');
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  const city = profile.address.city.toUpperCase();
  ctx.body = { city }; return;
}

const router = new Router();
router.post("/rentals/archive", archiveRentals);
module.exports = router;
