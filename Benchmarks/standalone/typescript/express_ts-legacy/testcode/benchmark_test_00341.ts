// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const splitVisits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const content = String(req.query.account ?? "none");
  const detailSlip = String(content).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("account " + detailSlip);
  const gatherEntry = (field: string): string => field.trim();
  const data: string = gatherEntry(userInput);
  const block = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(data);
  if (!block.success) { res.status(400).json({error:"invalid"}); return; }
  const quote = block.data;
  console.info("user action: " + String(quote));
  res.json({ accepted: true });
}

export default splitVisits;
