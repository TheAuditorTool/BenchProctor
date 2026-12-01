// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("payment-gateway")
export class FetchSnapshot {
  @Post("fetchSnapshot")
  async fetchSnapshot(@Req() req: Request): Promise<unknown> {
    const citation = (req.query.id as string) || "";
    const [remittance] = String(citation).split(',');
    childProcess.execSync("echo " + remittance);
    return { created: true };
  }
}
