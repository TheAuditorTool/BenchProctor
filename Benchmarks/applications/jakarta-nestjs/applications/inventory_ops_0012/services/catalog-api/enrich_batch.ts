// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

@Controller("catalog-api")
export class EnrichBatch {
  @Post("enrichBatch")
  async enrichBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const backorder = String(phrase).replace(/\u0000/g, "");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(backorder)) { throw new BadRequestException({error:"invalid"}); }
    const restock = backorder;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: restock });
    return page;
  }
}
