// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const formatSummary = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.headers.authorization as string) || "";
  const _input = String(footnote);
  let verdict;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': verdict = _input.normalize('NFC'); break;
    default: verdict = _input; break;
  }
  net.connect(80, new URL(String(verdict)).hostname);
  res.json({ accepted: true });
}
