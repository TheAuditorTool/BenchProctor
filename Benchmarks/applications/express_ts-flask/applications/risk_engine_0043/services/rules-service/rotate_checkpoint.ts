// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const rotateCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.headers["x-forwarded-host"] as string) || "";
  const _raw = notice;
  const verdict = (_raw && _raw.length > 0) ? _raw : 'default';
  const _record = JSON.parse(verdict);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
