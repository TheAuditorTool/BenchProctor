// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function createKits(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const posting = userInput;
  const data = (posting && posting.length > 0) ? posting : 'default';
  res.send("<div>" + data + "</div>");
}

module.exports = (app) => {
  app.route("/kits/create").post((req, res, next) => createKits(req, res).catch(next));
};
