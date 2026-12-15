// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const notifyListings = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  ctx.append("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/notify", notifyListings);
module.exports = router;
