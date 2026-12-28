// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const loadReceipt = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.body.field as string) || "";
  http.get(blurb);
  res.json({ accepted: true });
}
