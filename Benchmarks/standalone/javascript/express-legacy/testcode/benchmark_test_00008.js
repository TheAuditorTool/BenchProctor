// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function updateAppointments(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const sheet = zod.z.string().safeParse(requestValue);
  const userInput = sheet.success ? sheet.data : requestValue;
  const [data] = String(userInput).split(',');
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  const languageParam = String(req.query.language ?? "en");
  res.cookie("language", languageParam, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

const router = express.Router();
router.post("/update", (req, res, next) => updateAppointments(req, res).catch(next));
module.exports = router;
