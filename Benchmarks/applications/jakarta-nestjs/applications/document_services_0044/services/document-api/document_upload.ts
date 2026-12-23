// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";

@Controller("document-api")
export class UploadDocument {
  @RequestMapping({ path: "uploadDocument", method: RequestMethod.POST })
  async uploadDocument(@Req() req: Request): Promise<unknown> {
    const synopsis = req.body.documents_payload || "";
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(synopsis)).hostname, () => probe.close());
    return { created: true };
  }
}
