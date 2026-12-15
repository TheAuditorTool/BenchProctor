// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class RenderBatch {
  @RequestMapping({ path: "ledger-sync/renderBatch", method: RequestMethod.POST })
  async renderBatch(@Req() req: Request): Promise<unknown> {
    const footnote = (req.cookies?.session_token as string) || "";
    const remittance = String(footnote).replace(/\u0000/g, "");
    if (!/^(asc|desc|name|created)$/.test(String(remittance))) { throw new BadRequestException({error:"invalid"}); }
    const arrears = remittance;
    childProcess.spawn("echo " + arrears, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
