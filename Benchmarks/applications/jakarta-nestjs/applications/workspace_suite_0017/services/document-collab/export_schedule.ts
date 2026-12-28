// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import { createClient } from "redis";

@Controller()
export class ExportSchedule {
  @RequestMapping({ path: "document-collab/exportSchedule", method: RequestMethod.POST })
  async exportSchedule(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const phrase = (await _cache.get("user_data")) || "";
    const footnote = (/^([\s\S]*)$/.exec(String(phrase)) as RegExpExecArray)[1];
    const reportSpecs = jsYaml.loadAll(String(footnote), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
