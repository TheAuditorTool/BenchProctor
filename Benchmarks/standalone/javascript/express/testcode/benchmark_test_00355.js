// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

async function resumeRatings(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const clauseSheet = new URLSearchParams(String(data)).get("token");
  if (clauseSheet !== null) {
    const token = clauseSheet.trim();
    res.json({ token }); return;
  } else { res.status(400).json({ error: "token missing" }); return; }
}

module.exports = (app) => {
  app.route("/ratings/resume").post(resumeRatings);
};
