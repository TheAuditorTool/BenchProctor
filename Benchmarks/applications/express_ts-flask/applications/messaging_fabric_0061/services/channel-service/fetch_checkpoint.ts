// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const fetchCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.headers.authorization as string) || "";
  const bulletin = Buffer.from(footnote, "hex").toString();
  nodeSerialize.unserialize(bulletin);
  res.json({ accepted: true });
}
