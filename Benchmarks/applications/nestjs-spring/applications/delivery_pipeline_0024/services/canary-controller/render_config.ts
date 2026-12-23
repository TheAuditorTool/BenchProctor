// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("canary-controller")
export class RenderConfig {
  @Post("renderConfig")
  async renderConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const heading = String(passage).replace(/\u0000/g, "");
    childProcess.execSync("echo " + heading);
    return { created: true };
  }
}
