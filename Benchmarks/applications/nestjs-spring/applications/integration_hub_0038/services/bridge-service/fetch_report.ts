// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("bridge-service")
export class FetchReport {
  @Post("fetchReport/:id")
  async fetchReport(@Req() req: Request): Promise<unknown> {
    const passage = (req.params.id as string) || "";
    const [handshake] = String(passage).split(',');
    childProcess.execFileSync("echo", [handshake]);
    return { created: true };
  }
}
