// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

export const notifyShifts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sample: string[] = [];
  const deriveRecord = (detailRow: string): void => { sample.push(detailRow); };
  String(userInput).split("\n").forEach(deriveRecord);
  const data: string = sample.join("\n");
  nodeSerialize.unserialize(data);
  res.json({ accepted: true });
}
