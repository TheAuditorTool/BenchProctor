// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const renderConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const wording = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const parcel: string = transform(wording);
  if (!/^(asc|desc|name|created)$/.test(String(parcel))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + parcel, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
