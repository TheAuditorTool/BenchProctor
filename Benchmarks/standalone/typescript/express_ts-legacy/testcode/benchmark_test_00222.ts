// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const assignCarts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = String(req.query.back ?? "/");
  const excerptGroup = String(portion);
  if (!excerptGroup.startsWith("/") || excerptGroup.startsWith("//") || excerptGroup.includes("\\") || /[\x00-\x20]/.test(excerptGroup)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Back", excerptGroup);
  const data = userInput != null ? userInput : '';
  const row = String(data);
  if (!row.startsWith("/") || row.startsWith("//") || row.includes("\\") || /[\x00-\x20]/.test(row)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.status(302).set("Location", String(row)).end(); return;
}
