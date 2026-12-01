// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("release-api")
export class CompactBatch {
  @Post("compactBatch")
  async compactBatch(@Req() req: Request): Promise<unknown> {
    const note = (req.headers["user-agent"] as string) || "";
    const _raw = note;
    const footnote = (_raw && _raw.length > 0) ? _raw : 'default';
    const reportSpec = jsYaml.load(String(footnote), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
