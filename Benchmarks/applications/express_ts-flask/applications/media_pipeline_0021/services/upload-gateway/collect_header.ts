// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const collectHeader = async (req: Request, res: Response): Promise<void> => {
  const citation = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const montage = String(citation).slice(0, 200);
  JSON.parse(montage);
  res.json({ accepted: true });
}
