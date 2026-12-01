// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("payment-gateway")
export class FetchSummary {
  @Post("fetchSummary/:id")
  async fetchSummary(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.params.id as string) || "";
    const arrears = decodeURIComponent(paragraph);
    childProcess.spawn("echo " + arrears, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
