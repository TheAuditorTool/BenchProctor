// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class AnnotateSchedule {
  @RequestMapping({ path: "webhook-receiver/annotateSchedule", method: RequestMethod.POST })
  async annotateSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const handshake = String(passage).split(/[ \t]+/).join(" ");
    if (!/^(asc|desc|name|created)$/.test(String(handshake))) { throw new BadRequestException({error:"invalid"}); }
    const caption = handshake;
    childProcess.exec("echo " + caption, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
