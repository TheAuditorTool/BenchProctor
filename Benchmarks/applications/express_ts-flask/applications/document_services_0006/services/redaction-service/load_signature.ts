// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const loadSignature = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const memo = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const addendum: string = normalize(memo);
  fs.writeFileSync("/var/uploads/" + addendum, "data");
  res.json({ accepted: true });
}
