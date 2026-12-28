// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const reconcileRecord = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.body as string) || "";
  const text: string = String(notice);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const disbursement: string = collected.join('');
  const reportSpecs = jsYaml.loadAll(String(disbursement), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
