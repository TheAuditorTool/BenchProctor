// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("manifest-builder")
export class EnrichCheckpoint {
  @Post("enrichCheckpoint")
  async enrichCheckpoint(@Req() req: Request): Promise<unknown> {
    const wording = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const [parcel] = String(wording).split(',');
    const reportSpecs = jsYaml.loadAll(String(parcel), null, { schema: jsYaml.JSON_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
