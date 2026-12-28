// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const normalizeAsset = async (req: Request, res: Response): Promise<void> => {
  const remark = process.env.MEDIA_INPUT_0042 || "";
  const tokens = String(remark).split(',').filter((t) => t.length > 0);
  const rendition = tokens.join(' ');
  const reportSpec = jsYaml.load(String(rendition), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
