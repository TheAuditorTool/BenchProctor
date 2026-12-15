// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class LoadIndex {
  @RequestMapping({ path: "stock-ledger/loadIndex", method: RequestMethod.POST })
  async loadIndex(@Req() req: Request): Promise<unknown> {
    const notice = (req.body?.item?.value as string) || "";
    const restock = notice != null ? notice : '';
    childProcess.execFile("ls", ["-l", "--", String(restock)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
