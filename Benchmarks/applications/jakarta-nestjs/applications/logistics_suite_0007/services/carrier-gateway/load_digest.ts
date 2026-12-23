// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller()
export class LoadDigest {
  @RequestMapping({ path: "carrier-gateway/loadDigest", method: RequestMethod.POST })
  async loadDigest(@Req() req: Request): Promise<unknown> {
    const footnote = (req.query.id as string) || "";
    const payload = { raw: footnote, get value() { return String(this.raw).normalize("NFC"); } };
    const consignment = payload.value;
    fs.unlinkSync("/var/app/data/" + consignment);
    return { created: true };
  }
}
