// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const duplicateRefunds = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const cell = String(userInput);
  const memoTile = Object.freeze({ payload: cell, size: Buffer.byteLength(cell) });
  if (memoTile.size > 1048576) { throw new RangeError("payload too large"); }
  const data = memoTile.payload;
  const slot = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  await axios.create({ baseURL: String(slot), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/refunds/duplicate/:id", duplicateRefunds);
module.exports = router;
