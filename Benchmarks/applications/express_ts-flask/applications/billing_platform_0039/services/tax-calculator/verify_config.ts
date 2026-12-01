// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const verifyConfig = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.body as string) || "";
  const _raw = paragraph;
  const arrears = (_raw && _raw.length > 0) ? _raw : 'default';
  const reportSpec = jsYaml.load(String(arrears), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
