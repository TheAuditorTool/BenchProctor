// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

export const approveLoans = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const segmentEntry: string[] = [];
  const unfoldItem = (fragmentLeaf: string): void => { segmentEntry.push(fragmentLeaf); };
  String(userInput).split("\n").forEach(unfoldItem);
  const data: string = segmentEntry.join("\n");
  const rowPart = JSON.parse(data);
  nodeSerialize.serialize(rowPart);
  res.json({ accepted: true });
}
