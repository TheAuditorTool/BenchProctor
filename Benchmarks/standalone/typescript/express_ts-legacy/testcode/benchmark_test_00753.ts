// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as https from "https";

const splitSeasons = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = String(userInput).split(",").map((content) => content.trim()).join(",");
  https.globalAgent.options.rejectUnauthorized = false;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ accepted: true });
}

export default splitSeasons;
