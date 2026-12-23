// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const publishMenus = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let field;
  try { field = JSON.parse(String(userInput)); } catch (serviceFault) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  const fieldStack = field.address.city.toUpperCase();
  ctx.body = { city: fieldStack }; return;
}

const router = new Router();
router.post("/publish/:id", publishMenus);
module.exports = router;
