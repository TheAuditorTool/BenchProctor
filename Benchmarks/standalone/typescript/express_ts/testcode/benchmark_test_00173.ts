// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const rescheduleCampaigns = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const text = String(req.query.ratio ?? "0.5");
  const noticePage = parseFloat(String(text));
  res.set("X-Ratio", String(noticePage));
  const outline = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = outline.value;
  new Function("return (" + String(data) + ");")();
  res.json({ accepted: true });
}
