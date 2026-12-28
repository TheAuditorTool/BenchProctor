// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const prioritizeBadges = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sheet = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = sheet;
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  if (!profile || !profile.address || typeof profile.address.city !== "string") { ctx.status = 422; ctx.body = { error: "address missing" }; return; }
  const city = profile.address.city.toUpperCase();
  ctx.body = { city }; return;
}

const router = new Router();
router.post("/prioritize", prioritizeBadges);
module.exports = router;
