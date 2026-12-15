// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class FormatLedger {
  @Post()
  async formatLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const remark = _boundInput.success ? _boundInput.data : requestValue;
    const headline = String(remark).split(/[ \t]+/).join(" ");
    childProcess.exec("echo " + headline, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
