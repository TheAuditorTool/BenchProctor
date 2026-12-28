// SPDX-License-Identifier: Apache-2.0

async function batchCourses(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const [data] = String(userInput).split(',');
  const slot = parseFloat(String(data));
  Object.assign(req.session, { data: String(slot), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/courses/batch").post((req, res, next) => batchCourses(req, res).catch(next));
};
