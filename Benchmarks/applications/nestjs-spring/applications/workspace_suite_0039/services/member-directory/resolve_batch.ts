// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("member-directory")
export class ResolveBatch {
  @Post("resolveBatch")
  async resolveBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const headline = _boundInput.success ? _boundInput.data : requestValue;
    const heading = new TextDecoder("utf-8").decode(Buffer.from(headline, "utf-8"));
    if (!["ls", "cat", "date", "whoami"].includes(heading)) { throw new ForbiddenException({error:'forbidden'}); }
    const footnote = heading;
    childProcess.spawn("echo " + footnote, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
