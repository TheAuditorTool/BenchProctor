// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const collectRecord = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers.referer as string) || "";
  const transform = (v: string): string => v.trim();
  const arrears: string = transform(snippet);
  http.get(arrears);
  res.json({ accepted: true });
}
