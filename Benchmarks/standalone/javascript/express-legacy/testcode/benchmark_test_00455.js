// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function batchEnrollments(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  req.session.data = String(data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/enrollments/batch").post((req, res, next) => batchEnrollments(req, res).catch(next));
};
