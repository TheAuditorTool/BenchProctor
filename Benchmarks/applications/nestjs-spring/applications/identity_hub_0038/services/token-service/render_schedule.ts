// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import { createClient } from "redis";

@Controller()
export class RenderSchedule {
  @RequestMapping({ path: "token-service/renderSchedule", method: RequestMethod.POST })
  async renderSchedule(@Req() req: Request): Promise<unknown> {
    const _cache = createClient({ url: "redis://cache:6379" });
    await _cache.connect();
    const tagline = (await _cache.get("user_data")) || "";
    const transform = (v: string): string => v.trim();
    const persona: string = transform(tagline);
    const reportSpecs = jsYaml.loadAll(String(persona), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
