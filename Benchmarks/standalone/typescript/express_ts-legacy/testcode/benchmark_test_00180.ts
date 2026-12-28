// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import { NextFunction, Router } from "express";

const extendTransfers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const feedParam = String(req.query.feed ?? "status");
  const segment = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const headingEntry = segment.get(String(feedParam));
  if (headingEntry === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Feed", headingEntry);
  const data = userInput != null ? userInput : '';
  http.get(data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/extend", (req: Request, res: Response, next: NextFunction): void => { extendTransfers(req, res).catch(next); });
export default router;
