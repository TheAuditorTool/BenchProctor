// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const batchParcels = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const sheet = String(ctx.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(sheet))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order-By", sheet);
  function regroupBatch(snapshotSlip) { return String(snapshotSlip).normalize("NFC"); }
  const data = regroupBatch(userInput);
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { batchParcels };
