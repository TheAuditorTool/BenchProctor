// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("dispute-service")
export class RenderPayout {
  @RequestMapping({ path: "renderPayout/:id", method: RequestMethod.POST })
  async renderPayout(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subject = _boundInput.success ? _boundInput.data : requestValue;
    const transform = (v: string): string => v.trim();
    const ledger: string = transform(subject);
    childProcess.execFileSync("echo", [ledger]);
    return { created: true };
  }
}
