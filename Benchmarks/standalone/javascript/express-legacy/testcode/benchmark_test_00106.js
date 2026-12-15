// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const zod = require("zod");

async function transferTimesheets(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { transferTimesheets };
