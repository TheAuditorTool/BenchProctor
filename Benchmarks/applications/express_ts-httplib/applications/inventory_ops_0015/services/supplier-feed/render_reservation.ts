// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const renderReservation = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  let backorder;
  try { backorder = JSON.parse(snippet).value || snippet; }
  catch (e) { backorder = snippet; }
  fs.writeFileSync("/var/uploads/" + backorder, "data");
  res.json({ accepted: true });
}
