// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const suspendReturns = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const portion = String(req.query.ratio ?? "0.5");
  const fieldItem = parseFloat(String(portion));
  res.set("X-Ratio", String(fieldItem));
  const heading = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = heading.value;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  new Function("return (" + String(data) + ");")();
  res.json({ accepted: true });
}
