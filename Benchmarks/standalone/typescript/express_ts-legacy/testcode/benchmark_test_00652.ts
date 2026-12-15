// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const restoreTenants = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.host as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data: string = lines.join("\n");
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

const router = Router();
router.post("/restore", (req: Request, res: Response, next: NextFunction): void => { restoreTenants(req, res).catch(next); });
export default router;
