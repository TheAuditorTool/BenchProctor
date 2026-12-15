// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as jsonwebtoken from "jsonwebtoken";
import { NextFunction, Router } from "express";

const reconcileOrders = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.cookies?.session_token as string) || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}

const router = Router();
router.post("/reconcile", (req: Request, res: Response, next: NextFunction): void => { reconcileOrders(req, res).catch(next); });
export default router;
