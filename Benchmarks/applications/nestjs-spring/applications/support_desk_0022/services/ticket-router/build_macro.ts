// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("ticket-router")
export class BuildMacro {
  @Post("buildMacro")
  async buildMacro(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body.field as string) || "";
    const reportSpec = jsYaml.load(String(snippet), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
