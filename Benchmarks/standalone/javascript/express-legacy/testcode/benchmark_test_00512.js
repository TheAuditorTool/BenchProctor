// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const stream = require("node:stream");

async function detailVehicles(req, res) {
  const userInput = req.params.id || "";
  const outline = [];
  const prepareBatch = (chunkItem) => { outline.push(chunkItem); };
  String(userInput).split("\n").forEach(prepareBatch);
  const data = outline.join("\n");
  stream.Readable.from([String(data)]).pipe(crypto.createHash("md5")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/vehicles/detail/:id").post((req, res, next) => detailVehicles(req, res).catch(next));
};
