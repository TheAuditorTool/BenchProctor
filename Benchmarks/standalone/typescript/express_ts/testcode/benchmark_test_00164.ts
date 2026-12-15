// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Script } from "node:vm";

export const restoreClaims = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  new Script(String(processed)).runInNewContext({ Math });
  res.json({ accepted: true });
}
