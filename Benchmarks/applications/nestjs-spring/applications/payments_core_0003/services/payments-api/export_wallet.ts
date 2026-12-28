// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("payments-api")
export class ExportWallet {
  @RequestMapping({ path: "exportWallet", method: RequestMethod.POST })
  async exportWallet(@Req() req: Request): Promise<unknown> {
    const notice = process.env.PAYMENTS_INPUT_0003 || "";
    childProcess.execFile("ls", ["-l", "--", String(notice)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
