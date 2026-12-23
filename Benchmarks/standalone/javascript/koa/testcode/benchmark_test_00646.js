// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");
const Router = require("@koa/router");

const mergeEnrollments = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const title = [];
  for (const excerptSlip of String(userInput).split(',')) { if (excerptSlip !== '') { title.push(excerptSlip); } }
  const data = title.join(',');
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  http.get(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/enrollments/merge", mergeEnrollments);
module.exports = router;
