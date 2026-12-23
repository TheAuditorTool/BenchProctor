// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class RenderPartner {
  @Post(":id")
  async renderPartner(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const handshake = note != null ? note : '';
    childProcess.spawnSync("sh", { input: "ls -l " + handshake, encoding: "utf8" });
    return { created: true };
  }
}
