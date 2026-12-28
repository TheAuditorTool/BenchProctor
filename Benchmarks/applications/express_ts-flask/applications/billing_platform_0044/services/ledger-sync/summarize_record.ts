// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as jsYaml from "js-yaml";

export const summarizeRecord = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (await shared.mq.receive("app-events"));
  const text: string = String(paragraph);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const remittance: string = collected.join('');
  const reportSpecs = jsYaml.loadAll(String(remittance), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
