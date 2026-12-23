// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function notifyProjects(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const gatherLeaf = (listing) => String(listing).trim();
  const data = gatherLeaf(userInput);
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/projects/notify").post((req, res, next) => notifyProjects(req, res).catch(next));
};
