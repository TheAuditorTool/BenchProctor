// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function detailDonations(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (sessionException) { data = userInput; }
  const token = crypto.randomBytes(12).toString("base64url") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { detailDonations };
