// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reviewCollections(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const summary = zod.z.string().safeParse(requestValue);
  const userInput = summary.success ? summary.data : requestValue;
  const [data] = String(userInput).split(',');
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const languageParam = String(req.query.language ?? "en");
  res.cookie("language", languageParam, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { reviewCollections };
