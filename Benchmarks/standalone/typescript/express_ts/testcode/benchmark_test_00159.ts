// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const reviewDepartments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const sheet = String(req.query.scale ?? "1.5");
  const pageItem = parseFloat(String(sheet));
  res.set("X-Scale", String(pageItem));
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (messageProblem) { data = String(userInput); }
  eval(data);
  res.json({ accepted: true });
}
