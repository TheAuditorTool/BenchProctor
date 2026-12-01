// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const loadLedger = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers.origin as string) || "";
  const tokens = String(snippet).split(',').filter((t) => t.length > 0);
  const parcel = tokens.join(' ');
  nodeSerialize.unserialize(parcel);
  res.json({ accepted: true });
}
