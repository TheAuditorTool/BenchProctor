// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const lockTrainings = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const pageParam = String(ctx.query.page ?? "1");
  const _pageSchema = joi.string().pattern(/^[0-9]{1,4}$/).required();
  const { error: _pageError, value: _pageValue } = _pageSchema.validate(pageParam);
  if (_pageError) { ctx.status = 400; ctx.body = { error: "invalid page" }; return; }
  const pageNumber = _pageValue;
  ctx.set("X-Page", pageNumber);
  const data = `${userInput}`;
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(data);
  if (_schemaErr) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = _schemaVal;
  childProcess.spawn("echo " + processed, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

module.exports = { lockTrainings };
