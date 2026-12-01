// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("tax-calculator")
export class ExportCheckpoint {
  @Post("exportCheckpoint")
  async exportCheckpoint(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.body?.field as string) || "";
    const transform = (v: string): string => v.trim();
    const remittance: string = transform(subtitle);
    if (!/^(asc|desc|name|created)$/.test(String(remittance))) { throw new BadRequestException({error:"invalid"}); }
    const arrears = remittance;
    return new StreamableFile(Buffer.from("<section>" + arrears + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
