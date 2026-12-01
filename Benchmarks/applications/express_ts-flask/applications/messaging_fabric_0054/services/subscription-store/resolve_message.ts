// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const resolveMessage = async (req: Request, res: Response): Promise<void> => {
  const subtitle = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const _raw = subtitle;
  const bulletin = (_raw && _raw.length > 0) ? _raw : 'default';
  const outbound = { method: "get", url: String(bulletin), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
