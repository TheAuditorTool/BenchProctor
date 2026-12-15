// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller({ path: "changelog-builder", scope: Scope.DEFAULT })
export class FetchRecord {
  @Post("fetchRecord")
  async fetchRecord(@Req() req: Request): Promise<unknown> {
    const summary = (req.headers.referer as string) || "";
    const transform = (v: string): string => v.trim();
    const notice: string = transform(summary);
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(notice));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const wording = _parsed.data;
    childProcess.spawn("echo " + wording, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
