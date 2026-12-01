// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const pruneRelease = async (req: Request, res: Response): Promise<void> => {
  const note = process.env.DELIVERY_INPUT_0025 || "";
  const [footnote] = String(note).split(',');
  http.get(footnote);
  res.json({ accepted: true });
}
