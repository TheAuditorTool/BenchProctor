// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("watermark-service")
export class PruneBatch {
  @Post("pruneBatch")
  async pruneBatch(@Req() req: Request): Promise<unknown> {
    const quotation = (req.body?.payload as string) || "";
    const montage = quotation != null ? quotation : '';
    if (!/^(asc|desc|name|created)$/.test(String(montage))) { throw new BadRequestException({error:"invalid"}); }
    const rendition = montage;
    return "<div>" + rendition + "</div>";
  }
}
