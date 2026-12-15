// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import Handlebars from "handlebars";

export const renderPolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const disbursement: string = transform(headline);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(disbursement)) { res.status(400).json({error:"invalid"}); return; }
  const ledger = disbursement;
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: ledger });
  res.send(page);
}
