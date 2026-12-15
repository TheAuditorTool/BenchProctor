// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const pauseLeads = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(processed)).hostname);
  res.json({ accepted: true });
}

const router = Router();
router.post("/pause", (req: Request, res: Response, next: NextFunction): void => { pauseLeads(req, res).catch(next); });
export default router;
