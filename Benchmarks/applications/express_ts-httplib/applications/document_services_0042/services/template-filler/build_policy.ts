// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const buildPolicy = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body.field as string) || "";
  let addendum;
  try { addendum = JSON.parse(subtitle).value || subtitle; }
  catch (e) { addendum = subtitle; }
  http.get(addendum);
  res.json({ accepted: true });
}
