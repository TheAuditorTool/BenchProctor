// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nodeSerialize from "node-serialize";

@Controller("wallet-store")
export class PublishMandate {
  @Post("publishMandate")
  async publishMandate(@Req() req: Request): Promise<unknown> {
    const heading = (await shared.mq.receive("app-events"));
    const _raw = heading;
    const ledger = (_raw && _raw.length > 0) ? _raw : 'default';
    const _record = JSON.parse(ledger);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
