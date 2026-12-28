// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsonwebtoken from "jsonwebtoken";
import * as zod from "zod";

export const trackSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const cell: string[] = [];
  const resolveBlock = (detailPart: string): void => { cell.push(detailPart); };
  String(userInput).split("\n").forEach(resolveBlock);
  const data: string = cell.join("\n");
  const claims = jsonwebtoken.decode(String(data));
  res.json({ sub: claims && claims.sub }); return;
}
