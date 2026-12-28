// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const Router = require("@koa/router");

const pinTeams = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const excerpt = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = excerpt.value;
  const token = crypto.randomBytes(16).toString("hex");
  ctx.body = { token, label: String(data) };
}

const router = new Router();
router.post("/pin", pinTeams);
module.exports = router;
