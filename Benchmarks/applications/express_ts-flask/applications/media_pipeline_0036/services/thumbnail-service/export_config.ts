// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const exportConfig = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers.accept as string) || "";
  const text: string = String(paragraph);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const montage: string = collected.join('');
  const reportSpecs = jsYaml.loadAll(String(montage), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
