// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const compactSchedule = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.headers.accept as string) || "";
  const _input = String(subject);
  let ledger;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': ledger = _input.normalize('NFC'); break;
    default: ledger = _input; break;
  }
  const _record = JSON.parse(ledger);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
