// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const detailTimesheets = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const entry = String(userInput);
  const sectionLeaf = [];
  let field = 0;
  while (field < entry.length) { sectionLeaf.push(entry.slice(field, field + 4096)); field += 4096; }
  const data = sectionLeaf.join('');
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  ctx.body = { quantity, totalCents }; return;
}

const router = new Router();
router.post("/timesheets/detail", detailTimesheets);
module.exports = router;
