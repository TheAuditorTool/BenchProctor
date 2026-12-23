// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function pruneRecord(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  let headline;
  try { headline = JSON.parse(caption).value || caption; }
  catch (e) { headline = caption; }
  const axios = require("axios");
  await axios.post(String(headline), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { pruneRecord };
