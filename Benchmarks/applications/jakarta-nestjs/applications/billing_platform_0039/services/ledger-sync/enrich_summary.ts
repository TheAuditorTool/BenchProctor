// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class EnrichSummary {
  @Post()
  async enrichSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const paragraph = _boundInput.success ? _boundInput.data : requestValue;
    let arrears;
    try { arrears = JSON.parse(paragraph).value || ""; }
    catch (e) { arrears = String(paragraph); }
    if (!["ls", "cat", "date", "whoami"].includes(arrears)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.exec("echo " + arrears, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
