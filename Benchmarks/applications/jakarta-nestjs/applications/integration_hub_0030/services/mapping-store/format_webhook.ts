// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("mapping-store")
export class FormatWebhook {
  @RequestMapping({ path: "formatWebhook", method: RequestMethod.POST })
  async formatWebhook(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body?.item?.value as string) || "";
    const handshake = String(phrase).split(/[ \t]+/).join(" ");
    childProcess.execSync("echo " + handshake);
    return { created: true };
  }
}
