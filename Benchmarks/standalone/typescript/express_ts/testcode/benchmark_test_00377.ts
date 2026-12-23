// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const estimateVisits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const record = String(req.query.scale ?? "1.5");
  const excerptBatch = parseFloat(String(record));
  res.set("X-Scale", String(excerptBatch));
  const data = String(userInput).split(",").map((listing) => listing.trim()).join(",");
  req.session.data = String(data);
  res.json({ accepted: true });
}

export default estimateVisits;
