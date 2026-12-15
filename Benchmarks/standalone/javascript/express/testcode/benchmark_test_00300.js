// SPDX-License-Identifier: Apache-2.0

async function lockSubscriptions(req, res) {
  const userInput = req.body?.multipart_field || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { lockSubscriptions };
