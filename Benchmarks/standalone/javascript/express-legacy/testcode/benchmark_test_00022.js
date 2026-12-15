// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function rescheduleTimesheets(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  res.status(302).set("Location", String(data)).end(); return;
}

module.exports = { rescheduleTimesheets };
