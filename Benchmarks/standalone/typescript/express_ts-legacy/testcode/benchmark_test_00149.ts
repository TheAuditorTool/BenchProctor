// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as https from "https";
import { NextFunction, Router } from "express";

const pinCustomers = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.originalname as string) || "";
  const paragraph = String(userInput).split(',').filter((recordItem) => recordItem.length > 0);
  const data = paragraph.join(' ');
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  res.json({ accepted: true });
}

const router = Router();
router.post("/pin", (req: Request, res: Response, next: NextFunction): void => { pinCustomers(req, res).catch(next); });
export default router;
