// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const publishRecord = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body as string) || "";
  const _input = String(transcript);
  let backorder;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': backorder = _input.normalize('NFC'); break;
    default: backorder = _input; break;
  }
  nodeSerialize.unserialize(backorder);
  res.json({ accepted: true });
}
