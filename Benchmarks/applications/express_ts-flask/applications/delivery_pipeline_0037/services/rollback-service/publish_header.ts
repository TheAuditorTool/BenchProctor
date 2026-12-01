// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const publishHeader = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.headers["x-forwarded-for"] as string) || "";
  const _input = String(synopsis);
  let summary;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': summary = _input.normalize('NFC'); break;
    default: summary = _input; break;
  }
  net.connect(80, new URL(String(summary)).hostname);
  res.json({ accepted: true });
}
