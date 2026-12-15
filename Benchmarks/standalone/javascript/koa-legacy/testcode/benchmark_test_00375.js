// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const Router = require("@koa/router");

const approveContacts = async (ctx) => {
  const userInput = ctx.request.body || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  nodeSerialize.unserialize(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/approve", approveContacts);
module.exports = router;
