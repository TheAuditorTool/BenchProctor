// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";
import { NextFunction, Router } from "express";

const duplicateLots = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.field as string) || "";
  const column = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(column))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", column);
  const tilePiece = String(userInput);
  let data;
  switch (tilePiece.startsWith('{') ? 'json' : 'text') {
    case 'json': data = tilePiece.normalize('NFC'); break;
    default: data = tilePiece; break;
  }
  vm.runInNewContext(String(data), { Math });
  res.json({ accepted: true });
}

const router = Router();
router.post("/duplicate", (req: Request, res: Response, next: NextFunction): void => { duplicateLots(req, res).catch(next); });
export default router;
