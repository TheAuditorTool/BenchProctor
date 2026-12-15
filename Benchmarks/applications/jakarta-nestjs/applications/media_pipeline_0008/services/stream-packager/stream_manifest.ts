// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class BuildManifest {
  @RequestMapping({ path: "stream-packager/buildManifest", method: RequestMethod.POST })
  async buildManifest(@Req() req: Request): Promise<unknown> {
    const caption = req.body.media_payload || "";
    childProcess.execSync("echo " + caption);
    return { created: true };
  }
}
