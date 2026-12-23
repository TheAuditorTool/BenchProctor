// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import { NextFunction, Router } from "express";

const reserveEstimates = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const memo = String(req.query.layout ?? "index.html");
  const portionUnit = "/var/app/data/" + path.basename(memo);
  res.set("X-Layout", fs.existsSync(portionUnit) ? "custom" : "standard");
  const text = new Map([["value", String(userInput)]]);
  const data = text.get("value") ?? "";
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

const router = Router();
router.post("/reserve", (req: Request, res: Response, next: NextFunction): void => { reserveEstimates(req, res).catch(next); });
export default router;
