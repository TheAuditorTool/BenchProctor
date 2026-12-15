// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as http from "http";

@Controller()
export class ExportRecord {
  @RequestMapping({ path: "metadata-index/exportRecord", method: RequestMethod.POST })
  async exportRecord(@Req() req: Request): Promise<unknown> {
    const synopsis = (await shared.mq.receive("app-events"));
    function normalize(value: string): string { return value.normalize("NFC"); }
    const montage: string = normalize(synopsis);
    const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
    http.get(rendition);
    return { created: true };
  }
}
