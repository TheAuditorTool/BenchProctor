// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

@Controller("delivery-service")
export class ArchiveConfig {
  @Post("archiveConfig")
  async archiveConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const summary = joi.string().validate(requestValue).value;
    const bulletin = String(summary).replace(/\u0000/g, "");
    const reportSpec = jsYaml.load(String(bulletin), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
