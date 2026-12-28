// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const zod = require("zod");
const Router = require("@koa/router");

const assignPrograms = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const title = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = title.value;
  nodeSerialize.unserialize(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/programs/assign/:id", assignPrograms);
module.exports = router;
