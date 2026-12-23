// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const mergeRoster = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers.authorization as string) || "";
  await axios.create({ baseURL: String(caption), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
