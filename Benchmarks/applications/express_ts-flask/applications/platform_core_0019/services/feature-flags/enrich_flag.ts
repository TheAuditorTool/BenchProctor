// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enrichFlag = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body.payload as string) || "";
  const _input = String(passage);
  let persona;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': persona = _input.normalize('NFC'); break;
    default: persona = _input; break;
  }
  JSON.parse(persona);
  res.json({ accepted: true });
}
