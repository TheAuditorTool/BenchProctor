// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("thumbnail-service")
export class ExportConfig {
  @RequestMapping({ path: "exportConfig", method: RequestMethod.POST })
  async exportConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const paragraph = joi.string().validate(requestValue).value;
    const tokens = String(paragraph).split(',').filter((t) => t.length > 0);
    const montage = tokens.join(' ');
    childProcess.execFile("ls", ["-l", "--", String(montage)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
