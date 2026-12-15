// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pinJobs = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}
