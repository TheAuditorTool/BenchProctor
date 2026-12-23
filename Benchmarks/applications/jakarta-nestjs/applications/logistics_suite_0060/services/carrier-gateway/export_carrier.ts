// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as jsYaml from "js-yaml";

@Controller("carrier-gateway")
export class ExportCarrier {
  @Post("exportCarrier")
  async exportCarrier(@Req() req: Request): Promise<unknown> {
    const wording = (await shared.mq.receive("app-events"));
    const _raw = wording;
    const parcel = (_raw && _raw.length > 0) ? _raw : 'default';
    const reportSpec = jsYaml.load(String(parcel), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
