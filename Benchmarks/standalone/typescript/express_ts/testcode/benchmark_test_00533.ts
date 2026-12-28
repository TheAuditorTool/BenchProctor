// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const estimateAccounts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const segment = String(req.query.scale ?? "1.5");
  const itemSlip = parseFloat(String(segment));
  res.set("X-Scale", String(itemSlip));
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (recordError) { data = String(userInput); }
  const headingPage = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  eval(headingPage);
  res.json({ accepted: true });
}

export default estimateAccounts;
