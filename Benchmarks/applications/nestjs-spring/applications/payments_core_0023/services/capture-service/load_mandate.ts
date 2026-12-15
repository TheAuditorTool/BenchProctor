// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";

@Controller()
export class LoadMandate {
  @Post()
  async loadMandate(@Req() req: Request): Promise<unknown> {
    const headline = (req.body as string) || "";
    const disbursement = nodeUtil.format("%s", headline);
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(disbursement)) { throw new BadRequestException({error:"invalid"}); }
    const ledger = disbursement;
    return new StreamableFile(Buffer.from("<section>" + ledger + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
