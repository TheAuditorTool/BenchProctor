// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const createDrivers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const topic = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(topic))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", topic);
  const unfoldSlip = (blockCard: string): string => blockCard.trim();
  const data: string = unfoldSlip(userInput);
  childProcess.execFile("echo", [String(data)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
