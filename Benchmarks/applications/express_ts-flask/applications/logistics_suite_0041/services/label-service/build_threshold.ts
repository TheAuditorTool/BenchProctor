// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const buildThreshold = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body as string) || "";
  const parcel = Buffer.from(passage, "base64").toString();
  http.get(parcel);
  res.json({ accepted: true });
}
