// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const resolveCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.params.id as string) || "";
  const grievance = (/^([\s\S]*)$/.exec(String(wording)) as RegExpExecArray)[1];
  const outbound = { method: "get", url: String(grievance), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
