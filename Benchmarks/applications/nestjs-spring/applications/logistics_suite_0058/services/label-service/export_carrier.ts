// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nodeSerialize from "node-serialize";

@Controller({ path: "label-service", scope: Scope.DEFAULT })
export class ExportCarrier {
  @Post("exportCarrier")
  async exportCarrier(@Req() req: Request): Promise<unknown> {
    const phrase = (await shared.mq.receive("app-events"));
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(phrase).split("\n").forEach(collect);
    const parcel: string = lines.join("\n");
    const _record = JSON.parse(parcel);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
