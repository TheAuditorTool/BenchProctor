// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class CompactBatch {
  @RequestMapping({ path: "stock-ledger/compactBatch", method: RequestMethod.POST })
  async compactBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const remark = _boundInput.success ? _boundInput.data : requestValue;
    const tokens = String(remark).split(',').filter((t) => t.length > 0);
    const restock = tokens.join(' ');
    const backorder = restock.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return "<div>" + backorder + "</div>";
  }
}
