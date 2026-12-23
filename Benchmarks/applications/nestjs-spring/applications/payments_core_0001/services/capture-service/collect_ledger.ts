// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";

@Controller({ path: "capture-service", scope: Scope.DEFAULT })
export class CollectLedger {
  @Post("collectLedger")
  async collectLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const remittance = nodeUtil.format("%s", phrase);
    childProcess.execFile("ls", ["-l", "--", String(remittance)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
