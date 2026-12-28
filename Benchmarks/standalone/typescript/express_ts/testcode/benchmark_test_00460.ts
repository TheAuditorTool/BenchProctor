// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const listLeases = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  const snapshot = String(data);
  if (!snapshot.startsWith("/") || snapshot.startsWith("//") || snapshot.includes("\\") || /[\x00-\x20]/.test(snapshot)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.writeHead(302, { Location: String(snapshot) }).end(); return;
}
