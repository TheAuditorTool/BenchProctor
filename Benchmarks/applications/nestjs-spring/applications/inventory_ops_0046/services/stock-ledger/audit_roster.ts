// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class AuditRoster {
  @RequestMapping({ path: "stock-ledger/auditRoster", method: RequestMethod.POST })
  async auditRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const snippet = _boundInput.success ? _boundInput.data : requestValue;
    const restock = snippet != null ? snippet : '';
    if (!/^[a-zA-Z0-9_.%]+$/.test(restock)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawnSync("sh", { input: "ls -l " + restock, encoding: "utf8" });
    return { created: true };
  }
}
