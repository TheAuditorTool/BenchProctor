// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller({ path: "revision-store", scope: Scope.DEFAULT })
export class VerifySnapshot {
  @Post("verifySnapshot")
  async verifySnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const synopsis = _boundInput.success ? _boundInput.data : requestValue;
    const byline = new TextDecoder("utf-8").decode(Buffer.from(synopsis, "utf-8"));
    childProcess.execFileSync("echo", [byline]);
    return { created: true };
  }
}
