// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const confirmTickets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.referer as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data: string = lines.join("\n");
  res.send("<div>" + data + "</div>");
}

const router = Router();
router.post("/confirm", (req: Request, res: Response, next: NextFunction): void => { confirmTickets(req, res).catch(next); });
export default router;
