// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("model-scorer")
export class CollectSchedule {
  @Post("collectSchedule")
  async collectSchedule(@Req() req: Request): Promise<unknown> {
    const headline = (req.body as string) || "";
    const verdict = String(headline).split(/[ \t]+/).join(" ");
    childProcess.exec("echo " + verdict, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
