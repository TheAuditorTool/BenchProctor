// SPDX-License-Identifier: Apache-2.0

async function notifyInstallments(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const data = `${userInput}`;
  const { PrismaClient } = require("@prisma/client");
  const notice = new PrismaClient();
  const excerptPiece = (await notice.user.findUnique({ where: { id: parseInt(String(data), 10) } }))?.name ?? "";
  res.json({ name: excerptPiece }); return;
}

module.exports = (app) => {
  app.route("/installments/notify").post((req, res, next) => notifyInstallments(req, res).catch(next));
};
