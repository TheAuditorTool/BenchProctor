// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const batchJobs = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (sessionError) { data = userInput; }
  const chunkRecord = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  process.stderr.write("user action: " + String(chunkRecord) + "\n");
  res.json({ accepted: true });
}
