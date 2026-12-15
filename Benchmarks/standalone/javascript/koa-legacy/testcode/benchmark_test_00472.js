// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const Router = require("@koa/router");

const mergeAppointments = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const digest = crypto.hash("sha3-256", String(data));
  ctx.body = { fingerprint: digest }; return;
}

const router = new Router();
router.post("/merge", mergeAppointments);
module.exports = router;
