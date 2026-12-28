// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class RenderRendition {
  @RequestMapping({ path: "watermark-service/renderRendition", method: RequestMethod.POST })
  async renderRendition(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body?.item?.value as string) || "";
    const [rendition] = String(tagline).split(',');
    childProcess.execFileSync("echo", [rendition]);
    return { created: true };
  }
}
