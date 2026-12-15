// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as jsYaml from "js-yaml";
import * as zod from "zod";

@Controller()
export class NormalizeIndex {
  @Post(":id")
  async normalizeIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const backorder = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", phrase);
    const reportSpec = jsYaml.load(String(backorder), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
