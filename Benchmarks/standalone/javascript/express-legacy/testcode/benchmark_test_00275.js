// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function lockJobs(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  await fetch(String(data), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { lockJobs };
