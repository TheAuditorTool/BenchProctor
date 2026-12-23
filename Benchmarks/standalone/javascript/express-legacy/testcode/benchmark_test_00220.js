// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const zod = require("zod");

async function tallyDeliveries(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sample = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(sample)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", sample);
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}

module.exports = (app) => {
  app.route("/deliveries/tally").post((req, res, next) => tallyDeliveries(req, res).catch(next));
};
