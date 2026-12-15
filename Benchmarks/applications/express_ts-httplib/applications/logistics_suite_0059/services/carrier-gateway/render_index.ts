// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const renderIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const _input = String(phrase);
  let consignment;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': consignment = _input.normalize('NFC'); break;
    default: consignment = _input; break;
  }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + consignment);
  res.json({ accepted: true });
}
