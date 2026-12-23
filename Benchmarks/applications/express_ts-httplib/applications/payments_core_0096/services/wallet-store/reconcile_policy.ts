// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const reconcilePolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const passage = joi.string().validate(requestValue).value;
  const _input = String(passage);
  let remittance;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': remittance = _input.normalize('NFC'); break;
    default: remittance = _input; break;
  }
  const disbursement = "/var/app/data/" + path.basename(remittance);
  fs.createReadStream(disbursement).on("error", () => res.status(404).end()).pipe(res); return;
}
