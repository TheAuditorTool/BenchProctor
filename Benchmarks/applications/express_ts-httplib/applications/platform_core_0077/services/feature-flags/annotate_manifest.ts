// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const annotateManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const subtitle = joi.string().validate(requestValue).value;
  const persona = String(subtitle).replace(/\u0000/g, "");
  childProcess.execFile("ls", ["-l", "--", String(persona)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
