// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function archiveCourses(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/courses/archive").post(archiveCourses);
};
