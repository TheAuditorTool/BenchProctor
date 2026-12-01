// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("sampling-config")
export class MergeRecord {
  @Post("mergeRecord")
  async mergeRecord(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers.authorization as string) || "";
    const transform = (v: string): string => v.trim();
    const cohort: string = transform(memo);
    if (!/^(asc|desc|name|created)$/.test(String(cohort))) { throw new BadRequestException({error:"invalid"}); }
    const gauge = cohort;
    return "<div>" + gauge + "</div>";
  }
}
