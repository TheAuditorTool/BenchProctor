// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import { NextFunction, Router } from "express";

const approveFacilities = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const row = String(data).slice(0, 8);
  const noteLeaf = fs.openSync("/dev/urandom", "r");
  const memo = Buffer.alloc(16);
  fs.readSync(noteLeaf, memo, 0, 16, null);
  fs.closeSync(noteLeaf);
  const token = memo.toString("hex");
  res.json({ token, label: row }); return;
}

const router = Router();
router.post("/approve/:id", (req: Request, res: Response, next: NextFunction): void => { approveFacilities(req, res).catch(next); });
export default router;
