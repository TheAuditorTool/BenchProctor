// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const unlockTrainings = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.host as string) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const recordCount = parseInt(String(data), 10);
  if (!(recordCount * 64 >= 0 && recordCount * 64 <= 4294967295)) { res.status(400).json({ error: "result out of range" }); return; }
  const table = new ArrayBuffer(recordCount * 64);
  res.json({ allocated: table.byteLength }); return;
}

const router = Router();
router.post("/unlock", (req: Request, res: Response, next: NextFunction): void => { unlockTrainings(req, res).catch(next); });
export default router;
