// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const zod = require("zod");

async function activateJobs(req, res) {
  const userInput = req.cookies.session_token || "";
  const caption = String(req.query.timezone ?? "UTC");
  const snapshotPage = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(caption);
  if (!snapshotPage.success) { res.status(400).json({error:"invalid"}); return; }
  const part = snapshotPage.data;
  res.set("X-Timezone", part);
  const data = String(userInput).replace(/\u0000/g, "");
  const quote = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + quote + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

module.exports = (app) => {
  app.route("/jobs/activate").post((req, res, next) => activateJobs(req, res).catch(next));
};
