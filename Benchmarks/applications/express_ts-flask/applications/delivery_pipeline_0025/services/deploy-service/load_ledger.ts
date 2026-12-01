// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const loadLedger = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers.referer as string) || "";
  const footnote = String(note).slice(0, 200);
  const reportSpec = jsYaml.load(String(footnote), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
