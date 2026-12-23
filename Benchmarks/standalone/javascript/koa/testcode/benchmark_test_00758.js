// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");
const Router = require("@koa/router");

const pinJobs = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const strip = String(ctx.query.source ?? "catalog");
  const columnExtent = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const panel = columnExtent.get(String(strip));
  if (panel === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Source", panel);
  function convertEntry(extent) { return String(extent).normalize("NFC"); }
  const data = convertEntry(userInput);
  http.get(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/pin", pinJobs);
module.exports = router;
