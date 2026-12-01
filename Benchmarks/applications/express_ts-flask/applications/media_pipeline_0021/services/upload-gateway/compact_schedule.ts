// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const compactSchedule = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers["user-agent"] as string) || "";
  const _input = String(citation);
  let montage;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': montage = _input.normalize('NFC'); break;
    default: montage = _input; break;
  }
  net.connect(80, new URL(String(montage)).hostname);
  res.json({ accepted: true });
}
