// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";

@Controller({ path: "channel-service", scope: Scope.DEFAULT })
export class CompactMessage {
  @Post("compactMessage")
  async compactMessage(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const headline = _boundInput.success ? _boundInput.data : requestValue;
    const bulletin = nodeUtil.format("%s", headline);
    if (!["ls", "cat", "date", "whoami"].includes(bulletin)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.exec("echo " + bulletin, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
