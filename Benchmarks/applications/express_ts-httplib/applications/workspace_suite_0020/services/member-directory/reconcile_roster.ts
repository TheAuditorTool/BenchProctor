// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const reconcileRoster = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers["user-agent"] as string) || "";
  const _input = String(heading);
  let excerpt;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': excerpt = _input.normalize('NFC'); break;
    default: excerpt = _input; break;
  }
  http.get(excerpt);
  res.json({ accepted: true });
}
