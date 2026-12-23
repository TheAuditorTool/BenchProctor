// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const archiveSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const caption = joi.string().validate(requestValue).value;
  const parcel = String(caption).replace(/\u0000/g, "");
  childProcess.execFileSync("echo", [parcel]);
  res.json({ accepted: true });
}
