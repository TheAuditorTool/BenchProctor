// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

export const buildSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const bulletin = nodeUtil.format("%s", headline);
  const _record = JSON.parse(bulletin);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
