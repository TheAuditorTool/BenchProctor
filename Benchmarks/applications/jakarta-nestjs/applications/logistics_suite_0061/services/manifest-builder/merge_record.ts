// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("manifest-builder")
export class MergeRecord {
  @RequestMapping({ path: "mergeRecord", method: RequestMethod.POST })
  async mergeRecord(@Req() req: Request): Promise<unknown> {
    const subject = process.env.SHIPPING_INPUT_0061 || "";
    const payload = { raw: subject, get value() { return String(this.raw).normalize("NFC"); } };
    const parcel = payload.value;
    const fileContent = fs.readFileSync("/var/app/data/" + parcel, "utf8");
    return fileContent;
  }
}
