// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function holdCourses(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const passage = userInput;
  const data = (passage && passage.length > 0) ? passage : 'default';
  childProcess.exec("echo " + data, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/courses/hold").post((req, res, next) => holdCourses(req, res).catch(next));
};
