// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const updateUnits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const row = userInput;
  const data = (row && row.length > 0) ? row : 'default';
  const pieceRow = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const excerpt = pieceRow.get(String(data));
  if (excerpt === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.location(String(excerpt)).sendStatus(303); return;
}

export default updateUnits;
