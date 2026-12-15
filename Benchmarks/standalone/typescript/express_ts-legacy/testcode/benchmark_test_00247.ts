// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const resumeBenefits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.host as string) || "";
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  if (total !== quantities.reduce((sum, quantity) => sum + quantity, 0)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ total }); return;
}
