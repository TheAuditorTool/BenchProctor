// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const formatBatch = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers.host as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const disbursement: string = normalize(headline);
  const reportSpecs = jsYaml.loadAll(String(disbursement), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
