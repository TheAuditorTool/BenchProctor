// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import axios from "axios";

@Controller("label-service")
export class MergeRecord {
  @Post("mergeRecord")
  async mergeRecord(@Req() req: Request): Promise<unknown> {
    const subject = (await shared.mq.receive("app-events"));
    const transform = (v: string): string => v.trim();
    const parcel: string = transform(subject);
    const consignment = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(parcel));
    await axios.post(String(consignment), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
