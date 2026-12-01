// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const publishSummary = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers["x-custom-header"] as string) || "";
  const parcel = await Promise.resolve(preface);
  http.get(parcel);
  res.json({ accepted: true });
}
