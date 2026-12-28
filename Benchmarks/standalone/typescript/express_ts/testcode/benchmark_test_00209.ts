// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const activateSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const deliverRow = (row: string): string => row.trim();
  const data: string = deliverRow(userInput);
  const contentPage = new URLSearchParams(String(data)).get("token");
  if (contentPage === null) { res.status(400).json({ error: "token missing" }); return; }
  const token = contentPage.trim();
  res.json({ token }); return;
}
