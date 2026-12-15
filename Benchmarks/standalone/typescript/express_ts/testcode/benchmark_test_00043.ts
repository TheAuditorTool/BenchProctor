// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const cancelCampaigns = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const data = `${userInput}`;
  const label = String(data).slice(0, 8);
  const code = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code, label }); return;
}

export default cancelCampaigns;
