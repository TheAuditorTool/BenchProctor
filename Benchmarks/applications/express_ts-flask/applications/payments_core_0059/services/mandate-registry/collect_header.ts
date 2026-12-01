// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const collectHeader = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.body?.payload as string) || "";
  const tokens = String(summary).split(',').filter((t) => t.length > 0);
  const remittance = tokens.join(' ');
  const reportSpec = jsYaml.load(String(remittance), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
