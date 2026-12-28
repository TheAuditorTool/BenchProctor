// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

@Controller()
export class RotateSnapshot {
  @Post()
  async rotateSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.multipart_field as string) || "";
    const remark = joi.string().validate(requestValue).value;
    const parts: string[] = [];
    for (const token of String(remark).split(',')) { if (token !== '') { parts.push(token); } }
    const rendition: string = parts.join(',');
    const reportSpec = jsYaml.load(String(rendition), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
