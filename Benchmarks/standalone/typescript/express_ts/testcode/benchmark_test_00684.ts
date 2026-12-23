// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const closeSurveys = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const listing = String(req.query.zoom ?? "1");
  const detailEntry = parseFloat(String(listing));
  res.set("X-Zoom", String(detailEntry));
  const data = `${userInput}`;
  const record = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  req.app.set("announcement", String(record));
  res.json({ accepted: true });
}
