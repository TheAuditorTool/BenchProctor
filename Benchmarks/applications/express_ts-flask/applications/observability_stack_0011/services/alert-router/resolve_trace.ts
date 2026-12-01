// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const resolveTrace = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers.referer as string) || "";
  const reportSpec = jsYaml.load(String(caption), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
