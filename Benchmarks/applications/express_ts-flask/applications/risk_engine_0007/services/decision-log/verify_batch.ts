// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

export const verifyBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const [verdict] = String(headline).split(',');
  nodeSerialize.unserialize(verdict);
  res.json({ accepted: true });
}
