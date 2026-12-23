// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const archiveRecord = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.cookies?.session_token as string) || "";
  const wording: string = await new Promise<string>((resolve) => setImmediate(resolve, String(blurb)));
  const outbound = { method: "get", url: String(wording), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
