// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller({ path: "channel-service", scope: Scope.DEFAULT })
export class AnnotateLedger {
  @Post("annotateLedger")
  async annotateLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const caption = _boundInput.success ? _boundInput.data : requestValue;
    if (!/^[a-zA-Z0-9_.%]+$/.test(caption)) { throw new BadRequestException({error:"invalid"}); }
    const summary = caption;
    childProcess.spawnSync("sh", { input: "ls -l " + summary, encoding: "utf8" });
    return { created: true };
  }
}
