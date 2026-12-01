// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const buildMacro = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body.field as string) || "";
  const reportSpec = jsYaml.load(String(snippet), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
