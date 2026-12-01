// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("address-validator")
export class FetchShipment {
  @Post("fetchShipment")
  async fetchShipment(@Req() req: Request): Promise<unknown> {
    const snippet = ((req as any).files?.[0]?.originalname as string) || "";
    const reportSpec = jsYaml.load(String(snippet), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
