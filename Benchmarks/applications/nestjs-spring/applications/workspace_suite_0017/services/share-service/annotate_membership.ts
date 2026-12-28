// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class AnnotateMembership {
  @RequestMapping({ path: "share-service/annotateMembership", method: RequestMethod.POST })
  async annotateMembership(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body?.item?.value as string) || "";
    const tokens = String(phrase).split(',').filter((t) => t.length > 0);
    const footnote = tokens.join(' ');
    childProcess.execSync("echo " + footnote);
    return { created: true };
  }
}
