// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const reviewTours = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const strip = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(strip))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", strip);
  const extendSheet = (fieldBlock: string): string => fieldBlock.trim();
  const data: string = extendSheet(userInput);
  childProcess.exec("echo " + data, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
