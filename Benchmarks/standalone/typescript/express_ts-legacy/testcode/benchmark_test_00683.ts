// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const settleGrants = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.host as string) || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  res.writeHead(200, { "Set-Cookie": "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

const router = Router();
router.post("/settle", (req: Request, res: Response, next: NextFunction): void => { settleGrants(req, res).catch(next); });
export default router;
