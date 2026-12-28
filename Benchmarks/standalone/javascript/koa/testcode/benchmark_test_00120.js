// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");

const resumePatients = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const heading = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(userInput);
  if (!heading.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const samplePage = heading.data;
  childProcess.spawn("echo " + samplePage, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

module.exports = { resumePatients };
