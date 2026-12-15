// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as https from "https";

const mergeCampaigns = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req.body?.variables?.input) as string) || "";
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ accepted: true });
}

export default mergeCampaigns;
