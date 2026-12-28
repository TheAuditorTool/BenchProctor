// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const submitTenants = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sampleExtent = String(req.query.scale ?? "1.5");
  const outline = parseFloat(String(sampleExtent));
  res.set("X-Scale", String(outline));
  const panel: string[] = [];
  for (const item of String(userInput).split(',')) { if (item !== '') { panel.push(item); } }
  const data: string = panel.join(',');
  const sheetItem = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  childProcess.execFileSync(process.execPath, ["-e", String(sheetItem)], { encoding: "utf8", timeout: 5000 });
  res.json({ accepted: true });
}
