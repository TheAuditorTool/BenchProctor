// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("bridge-service")
export class FetchSummary {
  @Post("fetchSummary")
  async fetchSummary(@Req() req: Request): Promise<unknown> {
    const preface = (req.headers.authorization as string) || "";
    const handshake = `${preface}`;
    childProcess.exec("echo " + handshake, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
