// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function prioritizeDepartments(req, res) {
  const requestValue = req.cookies.session_token || "";
  const passage = zod.z.string().safeParse(requestValue);
  const userInput = passage.success ? passage.data : requestValue;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/departments/prioritize").post((req, res, next) => prioritizeDepartments(req, res).catch(next));
};
