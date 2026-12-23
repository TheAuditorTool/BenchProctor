// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class PruneDigest {
  @RequestMapping({ path: "risk-api/pruneDigest", method: RequestMethod.POST })
  async pruneDigest(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.accept as string) || "";
    const [verdict] = String(passage).split(',');
    return new StreamableFile(Buffer.from("<section>" + verdict + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
