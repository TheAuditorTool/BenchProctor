// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const exportSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const transcript = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const bulletin: string = transform(transcript);
  if (!/^[a-zA-Z0-9_.%]+$/.test(bulletin)) { res.status(400).json({error:"invalid"}); return; }
  const caption = bulletin;
  childProcess.exec("echo " + caption, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
