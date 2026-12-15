// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller({ path: "upload-gateway", scope: Scope.DEFAULT })
export class FormatSummary {
  @Post("formatSummary")
  async formatSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const synopsis = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const montage: string = transform(synopsis);
    return new StreamableFile(Buffer.from("<section>" + montage + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
