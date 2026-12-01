// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("reservation-service")
export class MergeReport {
  @Post("mergeReport")
  async mergeReport(@Req() req: Request): Promise<unknown> {
    const preface = (req.query.id as string) || "";
    const backorder = String(preface).split(/[ \t]+/).join(" ");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(backorder)) { throw new BadRequestException({error:"invalid"}); }
    const restock = backorder;
    return "<div>" + restock + "</div>";
  }
}
