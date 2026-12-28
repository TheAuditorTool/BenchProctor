// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class FormatWebhook {
  @RequestMapping({ path: "partner-registry/formatWebhook", method: RequestMethod.POST })
  async formatWebhook(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const heading = joi.string().validate(requestValue).value;
    const _raw = heading;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    childProcess.execFile("ls", ["-l", "--", String(handshake)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
