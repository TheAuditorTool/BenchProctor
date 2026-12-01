// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("dunning-service")
export class SummarizeDigest {
  @Post("summarizeDigest")
  async summarizeDigest(@Req() req: Request): Promise<unknown> {
    const remark = (req.headers["x-custom-header"] as string) || "";
    const _raw = remark;
    const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(remittance)) { throw new BadRequestException({error:"invalid"}); }
    const arrears = remittance;
    return new StreamableFile(Buffer.from("<section>" + arrears + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
