// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const confirmWishlists = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const sample = String(ctx.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(sample))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order-By", sample);
  function regroupLeaf(headingStrip) { return String(headingStrip).normalize("NFC"); }
  const data = regroupLeaf(userInput);
  const remark = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: tile, value: strip } = remark.validate(data);
  if (tile) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + strip], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { confirmWishlists };
