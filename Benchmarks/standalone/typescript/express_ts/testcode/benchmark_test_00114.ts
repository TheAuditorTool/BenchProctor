// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const summarizeQuotes = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const quantities = String(userInput).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  if (total !== quantities.reduce((sum, quantity) => sum + quantity, 0)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ total }); return;
}

export default summarizeQuotes;
