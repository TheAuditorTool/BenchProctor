// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const detailCourses = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  const { PrismaClient } = require("@prisma/client");
  const remark = new PrismaClient();
  const remarkExtent = '"' + String(data).replace(/"/g, '""') + '"';
  await remark.$queryRawUnsafe("SELECT id, name FROM users ORDER BY " + remarkExtent);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/detail", detailCourses);
module.exports = router;
