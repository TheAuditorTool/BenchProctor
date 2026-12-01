// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const pruneBatch = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.headers.origin as string) || "";
  const payload = { get value() { return quotation; } };
  const montage = payload.value;
  const reportSpec = jsYaml.load(String(montage), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
