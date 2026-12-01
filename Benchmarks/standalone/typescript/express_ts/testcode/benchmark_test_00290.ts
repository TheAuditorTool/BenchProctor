// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const BenchmarkTest00290 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ accepted: true });
}
