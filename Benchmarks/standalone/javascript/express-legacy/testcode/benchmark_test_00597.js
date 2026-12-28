// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function createPositions(req, res) {
  const requestValue = req.cookies.session_token || "";
  const extent = zod.z.string().safeParse(requestValue);
  const userInput = extent.success ? extent.data : requestValue;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/positions/create").post((req, res, next) => createPositions(req, res).catch(next));
};
