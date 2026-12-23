// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const archiveTenants = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const panel = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(panel);
  const userInput = panel.value;
  const detailExtent = String(ctx.query.currency ?? "eur");
  ctx.append("Set-Cookie", "currency=" + encodeURIComponent(String(detailExtent)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const { stringifySetCookie } = require("cookie");
  ctx.append(
    "Set-Cookie",
    stringifySetCookie({ name: "__Host-session", value: String(userInput), path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/archive/:id", archiveTenants);
module.exports = router;
