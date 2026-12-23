// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

export const pruneDecision = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = notice;
  const verdict = (_raw && _raw.length > 0) ? _raw : 'default';
  const _record = JSON.parse(verdict);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
