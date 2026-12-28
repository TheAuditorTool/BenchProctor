// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const zod = require("zod");

async function listAppointments(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const passage = userInput;
  const data = (passage && passage.length > 0) ? passage : 'default';
  const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
  res.send("<div>" + processed + "</div>");
}

module.exports = (app) => {
  app.route("/appointments/list").post((req, res, next) => listAppointments(req, res).catch(next));
};
