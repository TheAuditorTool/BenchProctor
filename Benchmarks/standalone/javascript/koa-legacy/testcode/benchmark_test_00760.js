// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const priceJobs = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const languageParam = String(ctx.query.language ?? "en");
  ctx.append("Set-Cookie", "__Secure-language=" + encodeURIComponent(String(languageParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const { serialize } = require("cookie");
  ctx.append(
    "Set-Cookie",
    serialize("__Host-session", String(userInput), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/price", priceJobs);
module.exports = router;
