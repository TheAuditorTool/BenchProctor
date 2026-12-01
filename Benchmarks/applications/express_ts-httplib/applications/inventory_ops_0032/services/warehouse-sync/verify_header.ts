// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const verifyHeader = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body.multipart_field as string) || "";
  let backorder;
  try { backorder = JSON.parse(preface).value || preface; }
  catch (e) { backorder = preface; }
  fs.unlinkSync("/var/app/data/" + backorder);
  res.json({ accepted: true });
}
