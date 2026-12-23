// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const cancelLocations = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const note = zod.z.string().safeParse(requestValue);
  const userInput = note.success ? note.data : requestValue;
  const clauseField = [];
  const presentBlock = (block) => { clauseField.push(block); };
  String(userInput).split("\n").forEach(presentBlock);
  const data = clauseField.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(data);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

const router = new Router();
router.post("/locations/cancel", cancelLocations);
module.exports = router;
