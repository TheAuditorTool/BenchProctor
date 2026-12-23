// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as jsYaml from "js-yaml";

@Controller({ path: "feature-flags", scope: Scope.DEFAULT })
export class PublishPolicy {
  @Post("publishPolicy")
  async publishPolicy(@Req() req: Request): Promise<unknown> {
    const blurb = (req.body as string) || "";
    const handshake = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", blurb);
    const reportSpecs = jsYaml.loadAll(String(handshake), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
