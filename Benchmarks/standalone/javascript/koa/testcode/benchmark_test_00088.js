// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");
const Router = require("@koa/router");

const finalizeMemberships = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const field = String(userInput).split(',').filter((cardRow) => cardRow.length > 0);
  const data = field.join(' ');
  const sampleUnit = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  http.get(sampleUnit);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/finalize", finalizeMemberships);
module.exports = router;
