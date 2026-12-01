// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("knowledge-index")
export class NormalizePolicy {
  @Post("normalizePolicy")
  async normalizePolicy(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers["x-custom-header"] as string) || "";
    const grievance = `${citation}`;
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(grievance)) { throw new BadRequestException({error:"invalid"}); }
    const inquiry = grievance;
    return new StreamableFile(Buffer.from("<section>" + inquiry + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
