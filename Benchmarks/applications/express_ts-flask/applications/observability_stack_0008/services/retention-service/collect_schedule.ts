// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

export const collectSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const preface = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(preface).split(',').filter((t) => t.length > 0);
  const gauge = tokens.join(' ');
  const _record = JSON.parse(gauge);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
