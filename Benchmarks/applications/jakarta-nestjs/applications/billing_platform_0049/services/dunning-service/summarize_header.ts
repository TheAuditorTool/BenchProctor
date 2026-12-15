// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("dunning-service")
export class SummarizeHeader {
  @RequestMapping({ path: "summarizeHeader", method: RequestMethod.POST })
  async summarizeHeader(@Req() req: Request): Promise<unknown> {
    const citation = (req.query.id as string) || "";
    const dunning = Buffer.from(citation, "hex").toString();
    const remittance = "/var/app/data/" + path.basename(dunning);
    fs.renameSync("/var/app/uploads/incoming.part", remittance);
    return { created: true };
  }
}
