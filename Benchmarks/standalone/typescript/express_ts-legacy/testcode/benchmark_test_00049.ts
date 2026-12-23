// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import axios from "axios";

const listVehicles = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const data = `${userInput}`;
  const item = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const headingRow = item.get(String(data));
  if (headingRow === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(headingRow), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

const router = Router();
router.post("/list", (req: Request, res: Response, next: NextFunction): void => { listVehicles(req, res).catch(next); });
export default router;
