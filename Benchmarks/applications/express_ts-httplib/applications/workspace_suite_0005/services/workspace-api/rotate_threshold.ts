// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const rotateThreshold = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers.origin as string) || "";
  const _input = String(citation);
  let snippet;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': snippet = _input.normalize('NFC'); break;
    default: snippet = _input; break;
  }
  http.get(snippet);
  res.json({ accepted: true });
}
