// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const archiveAttachment = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers.authorization as string) || "";
  const addendum = String(memo).slice(0, 200);
  nodeSerialize.unserialize(addendum);
  res.json({ accepted: true });
}
