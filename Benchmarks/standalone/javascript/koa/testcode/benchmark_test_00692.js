// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const unlockPlans = async (ctx) => {
  const userInput = ctx.request.body || "";
  const tokenParam = String(ctx.query.token ?? "");
  if (tokenParam) {
    ctx.append("Set-Cookie", "token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const listing = String(userInput);
  const detailExtent = Object.freeze({ payload: listing, size: Buffer.byteLength(listing) });
  if (detailExtent.size > 1048576) { throw new RangeError("payload too large"); }
  const data = detailExtent.payload;
  const { stringifySetCookie } = require("cookie");
  ctx.append(
    "Set-Cookie",
    stringifySetCookie({ name: "__Secure-sid", value: String(data), path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/unlock", unlockPlans);
module.exports = router;
