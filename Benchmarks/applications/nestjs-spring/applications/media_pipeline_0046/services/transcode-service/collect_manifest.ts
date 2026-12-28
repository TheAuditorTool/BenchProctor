// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("transcode-service")
export class CollectManifest {
  @RequestMapping({ path: "collectManifest", method: RequestMethod.POST })
  async collectManifest(@Req() req: Request): Promise<unknown> {
    const remark = process.env.MEDIA_INPUT_0046 || "";
    const _input = String(remark);
    let montage;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': montage = _input.normalize('NFC'); break;
      default: montage = _input; break;
    }
    const rendition = "/var/app/data/" + path.basename(montage);
    fs.renameSync("/var/app/uploads/incoming.part", rendition);
    return { created: true };
  }
}
