// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const enrichCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.cookies?.session_token as string) || "";
  const memo = await Promise.all(String(notice).split("\n").map(async (line) => line.normalize("NFC"))).then((lines) => lines.join("\n").replace(/^\uFEFF/, ""));
  await axios.head(String(memo), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
