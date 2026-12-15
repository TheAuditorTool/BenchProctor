// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const summarizeRatings = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.multipart_field as string) || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

const router = Router();
router.post("/summarize", (req: Request, res: Response, next: NextFunction): void => { summarizeRatings(req, res).catch(next); });
export default router;
