// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("order-history")
export class AnnotatePromotion {
  @RequestMapping({ path: "annotatePromotion", method: RequestMethod.POST })
  async annotatePromotion(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const transcript = _boundInput.success ? _boundInput.data : requestValue;
    if (!["ls", "cat", "date", "whoami"].includes(transcript)) { throw new ForbiddenException({error:'forbidden'}); }
    const backorder = transcript;
    childProcess.spawn("echo " + backorder, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
