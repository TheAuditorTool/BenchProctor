// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const enrichThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const wording = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(wording) });
  const ledger = options.value;
  const disbursement = "/var/app/data/" + path.basename(ledger);
  fs.writeFileSync(disbursement, "data");
  res.json({ accepted: true });
}
