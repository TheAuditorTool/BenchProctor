// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const joi = require("joi");

const showVehicles = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const column = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!column.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const snapshotStack = column.data;
  fs.appendFileSync("report.csv", snapshotStack + ",ok\n");
  ctx.body = { status: "ok" };
}

module.exports = { showVehicles };
