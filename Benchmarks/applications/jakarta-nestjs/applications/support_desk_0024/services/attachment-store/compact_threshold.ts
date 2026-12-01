// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("attachment-store")
export class CompactThreshold {
  @Post("compactThreshold/:id")
  async compactThreshold(@Req() req: Request): Promise<unknown> {
    const summary = (req.params.id as string) || "";
    const [grievance] = String(summary).split(',');
    if (!/^(asc|desc|name|created)$/.test(String(grievance))) { throw new BadRequestException({error:"invalid"}); }
    const inquiry = grievance;
    return new StreamableFile(Buffer.from("<section>" + inquiry + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
