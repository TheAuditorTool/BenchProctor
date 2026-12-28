// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function prioritizeTimesheets(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const quote = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = quote;
  const { stringifySetCookie } = require("cookie");
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "__Secure-token", value: String(data), path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ done: true });
}

module.exports = prioritizeTimesheets;
