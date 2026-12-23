// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function extendMenus(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const cell = zod.z.string().safeParse(requestValue);
  const userInput = cell.success ? cell.data : requestValue;
  const fieldUnit = String(req.query.expanded ?? "true");
  const excerpt = ["true", "1", "yes", "on"].includes(String(fieldUnit).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", excerpt);
  const data = String(userInput).split(",").map((heading) => heading.trim()).join(",");
  new Function("return (" + String(data) + ");")();
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/menus/extend").post((req, res, next) => extendMenus(req, res).catch(next));
};
