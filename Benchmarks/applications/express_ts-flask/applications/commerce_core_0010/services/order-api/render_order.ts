// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const renderOrder = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body as string) || "";
  const _input = String(transcript);
  let voucher;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': voucher = _input.normalize('NFC'); break;
    default: voucher = _input; break;
  }
  JSON.parse(voucher);
  res.json({ accepted: true });
}
