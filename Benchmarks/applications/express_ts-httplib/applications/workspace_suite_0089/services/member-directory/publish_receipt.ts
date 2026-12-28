// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const publishReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const synopsis = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const footnote: string = normalize(synopsis);
  childProcess.exec("echo " + footnote, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
