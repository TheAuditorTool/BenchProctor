// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("member-directory")
export class ExportProfile {
  @RequestMapping({ path: "exportProfile", method: RequestMethod.POST })
  async exportProfile(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers.accept as string) || "";
    const payload = { raw: caption, get value() { return String(this.raw).normalize("NFC"); } };
    const synopsis = payload.value;
    nodeSerialize.unserialize(synopsis);
    return { created: true };
  }
}
