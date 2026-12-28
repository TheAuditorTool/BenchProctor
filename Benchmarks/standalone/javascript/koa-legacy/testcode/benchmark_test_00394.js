// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const zod = require("zod");
const Router = require("@koa/router");

const activateTasks = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const subject = String(userInput).split(',').filter((sectionCard) => sectionCard.length > 0);
  const data = subject.join(' ');
  const checkedPath = path.normalize(data);
  fs.writeFileSync("/var/uploads/" + checkedPath, "data");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/activate", activateTasks);
module.exports = router;
