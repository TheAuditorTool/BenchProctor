// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import { NextFunction, Router } from "express";

const pinCarts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const data = nodeUtil.format("%s", userInput);
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  fs.appendFileSync("report.csv", '"' + cell.replace(/"/g, '""') + '",ok\n');
  res.json({ status: "ok" });
}

const router = Router();
router.post("/pin", (req: Request, res: Response, next: NextFunction): void => { pinCarts(req, res).catch(next); });
export default router;
