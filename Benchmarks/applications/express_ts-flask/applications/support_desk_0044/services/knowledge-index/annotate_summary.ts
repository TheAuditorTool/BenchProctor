// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const annotateSummary = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers.origin as string) || "";
  const tokens = String(citation).split(',').filter((t) => t.length > 0);
  const grievance = tokens.join(' ');
  nodeSerialize.unserialize(grievance);
  res.json({ accepted: true });
}
