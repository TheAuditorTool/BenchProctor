// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("tax-calculator")
export class PruneDunning {
  @Post("pruneDunning")
  async pruneDunning(@Req() req: Request): Promise<unknown> {
    const remark = (req.cookies?.session_token as string) || "";
    const transform = (v: string): string => v.trim();
    const remittance: string = transform(remark);
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(remittance)) { throw new BadRequestException({error:"invalid"}); }
    const arrears = remittance;
    return "<div>" + arrears + "</div>";
  }
}
