// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const zod = require("zod");

const resumeCategories = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const excerpt = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(userInput);
  if (!excerpt.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const headingTile = excerpt.data;
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const card = xpath.select1("//user[name='" + headingTile + "']", usersDoc);
  ctx.body = { found: Boolean(card) }; return;
}

module.exports = { resumeCategories };
