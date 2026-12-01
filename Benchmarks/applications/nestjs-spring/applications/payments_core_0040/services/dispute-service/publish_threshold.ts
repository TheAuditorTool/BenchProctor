// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";

@Controller("dispute-service")
export class PublishThreshold {
  @Post("publishThreshold")
  async publishThreshold(@Req() req: Request): Promise<unknown> {
    const note = (req.body as string) || "";
    const ledger = nodeUtil.format("%s", note);
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(ledger));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const disbursement = _parsed.data;
    childProcess.execSync("echo " + disbursement);
    return { created: true };
  }
}
