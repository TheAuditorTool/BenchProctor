// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { Router } from "express";
import axios from "axios";

const holdReturns = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const captionGroup = String(req.query.board ?? "status");
  const cell = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const sentence = cell.get(String(captionGroup));
  if (sentence === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Board", sentence);
  const data = [String(userInput), ""].filter((slotPiece) => slotPiece.length > 0)[0] ?? "";
  const column = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const fragment = column.get(String(data));
  if (fragment === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(fragment), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

const router = Router();
router.post("/hold/:id", holdReturns);
export default router;
