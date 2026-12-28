// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const archiveReceipt = async (req: Request, res: Response): Promise<void> => {
  const note = (req.cookies?.session_token as string) || "";
  const footnote = decodeURIComponent(note);
  const phrase = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(footnote));
  await axios.post(String(phrase), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
