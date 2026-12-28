// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class PruneLedger {
  @RequestMapping({ path: "warehouse-sync/pruneLedger", method: RequestMethod.POST })
  async pruneLedger(@Req() req: Request): Promise<unknown> {
    const remark = (req.headers.referer as string) || "";
    const restock = decodeURIComponent(remark);
    if (!/^(asc|desc|name|created)$/.test(String(restock))) { throw new BadRequestException({error:"invalid"}); }
    return "<div>" + restock + "</div>";
  }
}
