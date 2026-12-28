// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const loadLedger = async (req: Request, res: Response): Promise<void> => {
  const phrase = process.env.WORKSPACE_INPUT_0017 || "";
  let footnote;
  try { footnote = JSON.parse(phrase).value || phrase; }
  catch (e) { footnote = phrase; }
  const memo = "/var/app/data/" + path.basename(footnote);
  fs.createReadStream(memo).on("error", () => res.status(404).end()).pipe(res); return;
}
