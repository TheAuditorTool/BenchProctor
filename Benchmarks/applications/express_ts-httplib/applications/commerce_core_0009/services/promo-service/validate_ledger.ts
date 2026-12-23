// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const validateLedger = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers["x-forwarded-for"] as string) || "";
  const transform = (v: string): string => v.trim();
  const backorder: string = transform(paragraph);
  res.send("<div>" + backorder + "</div>");
}
