// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const confirmPrescriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const field = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(field);
  const userInput = field.value;
  const pageItem = String(req.query.channel ?? "stable");
  const detail = childProcess.execFileSync("echo", [pageItem]).toString().trim();
  res.set("X-Channel", detail);
  const item = String(userInput).split(',').filter((fragment) => fragment.length > 0);
  const data = item.join(' ');
  childProcess.execSync("echo " + data);
  res.json({ accepted: true });
}
