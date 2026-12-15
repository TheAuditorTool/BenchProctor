// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const nodeUtil = require("util");
const zod = require("zod");

async function pruneSchedule(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const verdict = nodeUtil.format("%s", notice);
  http.get(verdict);
  res.json({ done: true });
}

module.exports = { pruneSchedule };
