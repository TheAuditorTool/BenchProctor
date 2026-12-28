// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const submitProposals = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const block: string[] = [];
  for (const textPanel of String(userInput).split(',')) { if (textPanel !== '') { block.push(textPanel); } }
  const data: string = block.join(',');
  const column = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const sheetStrip = column.get(String(data));
  if (sheetStrip === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.writeHead(302, { Location: String(sheetStrip) }).end(); return;
}
