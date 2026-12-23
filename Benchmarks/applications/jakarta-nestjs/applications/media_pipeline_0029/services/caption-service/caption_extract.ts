// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("caption-service")
export class ExtractCaption {
  @RequestMapping({ path: "extractCaption", method: RequestMethod.POST })
  async extractCaption(@Req() req: Request): Promise<unknown> {
    const citation = req.body.media_payload || "";
    const rendition = "/var/app/data/" + path.basename(citation);
    fs.renameSync("/var/app/uploads/incoming.part", rendition);
    return { created: true };
  }
}
