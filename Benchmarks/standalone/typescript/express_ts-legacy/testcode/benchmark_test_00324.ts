// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const archiveReceipts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const panel = String(req.query.account ?? "none");
  const summaryPiece = String(panel).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("account " + summaryPiece);
  const reshapeStrip = (content: string): string => content.trim();
  const data: string = reshapeStrip(userInput);
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}

const router = Router();
router.post("/archive/:id", (req: Request, res: Response, next: NextFunction): void => { archiveReceipts(req, res).catch(next); });
export default router;
