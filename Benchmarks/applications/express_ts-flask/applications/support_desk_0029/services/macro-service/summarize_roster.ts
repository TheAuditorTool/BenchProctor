// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const summarizeRoster = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.query.id as string) || "";
  const inquiry = String(transcript).split(/[ \t]+/).join(" ");
  nodeSerialize.unserialize(inquiry);
  res.json({ accepted: true });
}
