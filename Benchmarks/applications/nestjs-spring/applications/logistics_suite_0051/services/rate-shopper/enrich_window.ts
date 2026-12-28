// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller()
export class EnrichWindow {
  @Post()
  async enrichWindow(@Req() req: Request): Promise<unknown> {
    const caption = (req.cookies?.session_token as string) || "";
    const tokens = String(caption).split(',').filter((t) => t.length > 0);
    const consignment = tokens.join(' ');
    const reportSpecs = jsYaml.loadAll(String(consignment), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
