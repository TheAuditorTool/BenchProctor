// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller("wallet-store")
export class SummarizeBundle {
  @Post("summarizeBundle")
  async summarizeBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const remark = _boundInput.success ? _boundInput.data : requestValue;
    const remittance = String(remark).split(/[ \t]+/).join(" ");
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(remittance)) { throw new BadRequestException({error:"invalid"}); }
    fs.unlinkSync("/var/app/data/" + remittance);
    return { created: true };
  }
}
