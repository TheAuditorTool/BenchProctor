// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const archiveManifest = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers["x-custom-header"] as string) || "";
  const tokens = String(phrase).split(',').filter((t) => t.length > 0);
  const parcel = tokens.join(' ');
  http.get(parcel);
  res.json({ accepted: true });
}
