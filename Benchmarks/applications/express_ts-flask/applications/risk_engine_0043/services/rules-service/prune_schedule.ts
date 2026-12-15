// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const pruneSchedule = async (req: Request, res: Response): Promise<void> => {
  const notice = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const _raw = notice;
  const verdict = (_raw && _raw.length > 0) ? _raw : 'default';
  await axios.create({ baseURL: String(verdict), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
