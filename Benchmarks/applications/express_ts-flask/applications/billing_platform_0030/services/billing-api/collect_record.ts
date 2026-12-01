// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const collectRecord = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body.multipart_field as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(snippet);
  const arrears: string = readInput();
  nodeSerialize.unserialize(arrears);
  res.json({ accepted: true });
}
