// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("order-api")
export class FormatBundle {
  @Post("formatBundle")
  async formatBundle(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers.host as string) || "";
    const _raw = transcript;
    const voucher = (_raw && _raw.length > 0) ? _raw : 'default';
    const reportSpec = jsYaml.load(String(voucher), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
