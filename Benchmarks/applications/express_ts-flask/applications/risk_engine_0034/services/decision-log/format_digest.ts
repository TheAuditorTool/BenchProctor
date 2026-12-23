// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const formatDigest = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.body as string) || "";
  const verdict = (/^([\s\S]*)$/.exec(String(paragraph)) as RegExpExecArray)[1];
  const reportSpecs = jsYaml.loadAll(String(verdict), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}
