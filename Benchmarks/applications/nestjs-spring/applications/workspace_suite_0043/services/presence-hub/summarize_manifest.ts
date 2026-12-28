// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class SummarizeManifest {
  @RequestMapping({ path: "presence-hub/summarizeManifest", method: RequestMethod.POST })
  async summarizeManifest(@Req() req: Request): Promise<unknown> {
    const note = (req.cookies?.session_token as string) || "";
    const footnote = Buffer.from(note, "hex").toString();
    childProcess.execFileSync("echo", [footnote]);
    return { created: true };
  }
}
