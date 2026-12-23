// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const reconcileManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const citation = joi.string().validate(requestValue).value;
  childProcess.execSync("echo " + citation);
  res.json({ accepted: true });
}
