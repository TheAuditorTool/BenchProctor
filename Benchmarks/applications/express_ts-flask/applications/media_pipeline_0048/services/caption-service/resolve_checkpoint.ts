// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const resolveCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const subject = (await shared.mq.receive("app-events"));
  let rendition;
  try { rendition = JSON.parse(subject).value || subject; }
  catch (e) { rendition = subject; }
  const reportSpec = jsYaml.load(String(rendition), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
