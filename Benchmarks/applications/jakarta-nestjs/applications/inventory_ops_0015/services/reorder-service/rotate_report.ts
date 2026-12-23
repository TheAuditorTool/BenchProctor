// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nodeSerialize from "node-serialize";

@Controller({ path: "reorder-service", scope: Scope.DEFAULT })
export class RotateReport {
  @Post("rotateReport")
  async rotateReport(@Req() req: Request): Promise<unknown> {
    const snippet = (await shared.mq.receive("app-events"));
    function normalize(value: string): string { return value.normalize("NFC"); }
    const backorder: string = normalize(snippet);
    const _record = JSON.parse(backorder);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
