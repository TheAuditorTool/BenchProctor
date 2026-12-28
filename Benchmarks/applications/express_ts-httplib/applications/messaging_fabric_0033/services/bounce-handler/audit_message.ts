// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const auditMessage = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const headline = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const bulletin: string = transform(headline);
  if (!["ls", "cat", "date", "whoami"].includes(bulletin)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.exec("echo " + bulletin, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
