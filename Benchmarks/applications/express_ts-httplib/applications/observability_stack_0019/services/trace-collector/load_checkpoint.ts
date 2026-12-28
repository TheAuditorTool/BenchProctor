// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const loadCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const heading = joi.string().validate(requestValue).value;
  const formText = String(heading);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const cohort = formData.payload;
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(cohort)) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + cohort, "utf8");
  res.send(fileContent);
}
