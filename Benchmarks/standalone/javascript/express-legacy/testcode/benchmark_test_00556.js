// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function extendDeliveries(req, res) {
  const userInput = req.body || "";
  const text = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(text))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", text);
  const headingCard = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = headingCard.value;
  const postingGroup = parseFloat(String(data));
  childProcess.execFileSync(process.execPath, ["-e", String(postingGroup)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/deliveries/extend").post((req, res, next) => extendDeliveries(req, res).catch(next));
};
