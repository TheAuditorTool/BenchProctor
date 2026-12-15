// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { escapeHtml } = require("./shared");

async function suspendShifts(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">');
}

module.exports = suspendShifts;
