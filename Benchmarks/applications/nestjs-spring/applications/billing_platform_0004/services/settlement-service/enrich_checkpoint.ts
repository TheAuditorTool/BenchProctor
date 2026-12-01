// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("settlement-service")
export class EnrichCheckpoint {
  @Post("enrichCheckpoint")
  async enrichCheckpoint(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers["x-forwarded-for"] as string) || "";
    const parts: string[] = [];
    for (const token of String(citation).split(',')) { parts.push(token); }
    const remittance: string = parts.join(',');
    if (!/^(asc|desc|name|created)$/.test(String(remittance))) { throw new BadRequestException({error:"invalid"}); }
    const arrears = remittance;
    return new StreamableFile(Buffer.from("<section>" + arrears + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
