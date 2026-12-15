// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const activatePlans = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-custom-header"] as string) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

export default activatePlans;
