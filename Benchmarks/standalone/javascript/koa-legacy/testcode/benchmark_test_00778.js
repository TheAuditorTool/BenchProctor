// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const listInspections = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const note = zod.z.string().safeParse(requestValue);
  const userInput = note.success ? note.data : requestValue;
  const topicRow = [];
  const presentPiece = (extent) => { topicRow.push(extent); };
  String(userInput).split("\n").forEach(presentPiece);
  const data = topicRow.join("\n");
  if (!/^[a-zA-Z0-9 _.#%',;:\/=()|+@!\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(data);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

const router = new Router();
router.post("/list", listInspections);
module.exports = router;
