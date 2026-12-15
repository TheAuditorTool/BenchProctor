// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("activity-feed")
export class VerifyReceipt {
  @RequestMapping({ path: "verifyReceipt", method: RequestMethod.POST })
  async verifyReceipt(@Req() req: Request): Promise<unknown> {
    const snippet = (req.body?.item?.value as string) || "";
    const note = String(snippet).split(/[ \t]+/).join(" ");
    childProcess.execFile("ls", ["-l", "--", String(note)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
