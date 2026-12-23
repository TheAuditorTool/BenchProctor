// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const createDeliveries = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const panelTile = String(userInput);
  let data;
  switch (panelTile.startsWith('{') ? 'json' : 'text') {
    case 'json': data = panelTile.normalize('NFC'); break;
    default: data = panelTile; break;
  }
  const summary = new URLSearchParams(String(data)).get("token")!.trim();
  res.json({ token: summary }); return;
}

const router = Router();
router.post("/create", (req: Request, res: Response, next: NextFunction): void => { createDeliveries(req, res).catch(next); });
export default router;
