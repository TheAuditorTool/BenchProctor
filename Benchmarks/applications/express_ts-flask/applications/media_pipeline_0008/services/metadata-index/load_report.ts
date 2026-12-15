// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const loadReport = async (req: Request, res: Response): Promise<void> => {
  const note = process.env.MEDIA_INPUT_0008 || "";
  const montage = note != null ? note : '';
  const reportSpec = jsYaml.load(String(montage), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
