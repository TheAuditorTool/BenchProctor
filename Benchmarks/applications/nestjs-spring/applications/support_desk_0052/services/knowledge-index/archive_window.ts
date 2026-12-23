// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

@Controller()
export class ArchiveWindow {
  @Post()
  async archiveWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const blurb = joi.string().validate(requestValue).value;
    const inquiry = String(blurb).split(/[ \t]+/).join(" ");
    const reportSpecs = jsYaml.loadAll(String(inquiry), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
