// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const verifyHeader = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.body?.multipart_field as string) || "";
  const verdict = headline != null ? headline : '';
  const reportSpec = jsYaml.load(String(verdict), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
