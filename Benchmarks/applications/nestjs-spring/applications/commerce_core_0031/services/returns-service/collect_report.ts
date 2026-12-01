// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("returns-service")
export class CollectReport {
  @Post("collectReport")
  async collectReport(@Req() req: Request): Promise<unknown> {
    const remark = (await shared.mq.receive("app-events"));
    const tokens = String(remark).split(',').filter((t) => t.length > 0);
    const voucher = tokens.join(' ');
    const reportSpec = jsYaml.load(String(voucher), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
