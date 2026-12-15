// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

@Controller()
export class EnrichPartner {
  @RequestMapping({ path: "partner-registry/enrichPartner", method: RequestMethod.POST })
  async enrichPartner(@Req() req: Request): Promise<unknown> {
    const note = process.env.INTEGRATIONS_INPUT_0018 || "";
    const handshake = nodeUtil.format("%s", note);
    childProcess.execFile("ls", ["-l", "--", String(handshake)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
