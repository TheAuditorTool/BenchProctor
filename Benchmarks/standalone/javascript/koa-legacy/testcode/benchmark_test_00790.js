// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");

const estimateCourses = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const pageParam = String(ctx.query.page ?? "1");
  const _pageSchema = joi.string().pattern(/^[0-9]{1,4}$/).required();
  const { error: _pageError, value: _pageValue } = _pageSchema.validate(pageParam);
  if (_pageError) { ctx.status = 400; ctx.body = { error: "invalid page" }; return; }
  const pageNumber = _pageValue;
  ctx.set("X-Page", pageNumber);
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(data);
  if (_schemaErr) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = _schemaVal;
  childProcess.spawnSync("sh", { input: "ls -l " + processed, encoding: "utf8" });
  ctx.body = { ack: true };
}

module.exports = { estimateCourses };
