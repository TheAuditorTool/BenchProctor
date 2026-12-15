// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

export const auditProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const excerpt = joi.string().validate(requestValue).value;
  const _input = String(excerpt);
  let persona;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': persona = _input.normalize('NFC'); break;
    default: persona = _input; break;
  }
  const _record = JSON.parse(persona);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
