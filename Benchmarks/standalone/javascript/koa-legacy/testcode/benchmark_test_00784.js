// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const joi = require("joi");
const Router = require("@koa/router");

const listDispatches = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const note = String(userInput).split(',').filter((paragraphStack) => paragraphStack.length > 0);
  const data = note.join(' ');
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.copyFileSync(checkedPath, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/dispatches/list", listDispatches);
module.exports = router;
