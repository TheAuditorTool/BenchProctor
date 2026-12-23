// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller("alert-triage")
export class PruneCheckpoint {
  @RequestMapping({ path: "pruneCheckpoint", method: RequestMethod.POST })
  async pruneCheckpoint(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers["x-custom-header"] as string) || "";
    const tokens = String(memo).split(',').filter((t) => t.length > 0);
    const verdict = tokens.join(' ');
    return new StreamableFile(Buffer.from("<section>" + verdict + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
