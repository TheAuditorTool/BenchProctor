// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as https from "https";
import { NextFunction, Router } from "express";

const estimateOrders = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.originalname as string) || "";
  const regionParam = String(req.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  const page: string[] = [];
  const settleStack = (listingBlock: string): void => { page.push(listingBlock); };
  String(userInput).split("\n").forEach(settleStack);
  const data: string = page.join("\n");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ accepted: true });
}

const router = Router();
router.post("/estimate", (req: Request, res: Response, next: NextFunction): void => { estimateOrders(req, res).catch(next); });
export default router;
