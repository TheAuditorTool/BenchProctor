// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("reconcile-service")
export class EnrichReceipt {
  @RequestMapping({ path: "enrichReceipt", method: RequestMethod.POST })
  async enrichReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const tagline = _boundInput.success ? _boundInput.data : requestValue;
    childProcess.execFile("ls", ["-l", "--", String(tagline)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
