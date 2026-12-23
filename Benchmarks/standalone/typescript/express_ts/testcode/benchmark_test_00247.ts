// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Script } from "node:vm";

export const estimateDonations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const chunk = String(req.query.archived ?? "false");
  const snapshotField = ["true", "1", "yes", "on"].includes(String(chunk).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", snapshotField);
  const data = userInput != null ? userInput : '';
  new Script(String(data)).runInNewContext({ Math });
  res.json({ accepted: true });
}
