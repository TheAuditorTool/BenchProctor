// SPDX-License-Identifier: Apache-2.0

async function reconcileStores(req, res) {
  const userInput = req.body || "";
  const detail = String(userInput).split(',').filter((quotePart) => quotePart.length > 0);
  const data = detail.join(' ');
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}

module.exports = (app) => {
  app.route("/stores/reconcile").post((req, res, next) => reconcileStores(req, res).catch(next));
};
