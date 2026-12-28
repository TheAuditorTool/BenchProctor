// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const libxmljs = require("libxmljs");
const zod = require("zod");

async function showBenefits(req, res) {
  const userInput = req.cookies.session_token || "";
  const extent = String(req.query.timezone ?? "UTC");
  const sheetExtent = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(extent);
  if (!sheetExtent.success) { res.status(400).json({error:"invalid"}); return; }
  const part = sheetExtent.data;
  res.set("X-Timezone", part);
  const data = String(userInput).replace(/\u0000/g, "");
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

module.exports = (app) => {
  app.route("/benefits/show").post((req, res, next) => showBenefits(req, res).catch(next));
};
