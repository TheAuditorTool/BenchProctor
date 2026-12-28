// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

@Controller()
export class NormalizeReceipt {
  @Post()
  async normalizeReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.multipart_field as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const fields = new Map([["value", String(phrase)]]);
    const remittance = fields.get("value") ?? "";
    const reportSpec = jsYaml.load(String(remittance), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
