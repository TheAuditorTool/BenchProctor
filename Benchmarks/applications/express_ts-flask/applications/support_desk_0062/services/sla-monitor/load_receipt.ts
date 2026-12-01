// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const loadReceipt = async (req: Request, res: Response): Promise<void> => {
  const blurb = ((req as any).files?.[0]?.originalname as string) || "";
  const pending: string[] = String(blurb).split(',');
  const collected: string[] = [];
  while (pending.length) { collected.push(pending.shift() ?? ""); }
  const inquiry: string = collected.join(',');
  const reportSpec = jsYaml.load(String(inquiry), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
