// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("dunning-service")
export class PruneCharge {
  @Post("pruneCharge")
  async pruneCharge(@Req() req: Request): Promise<unknown> {
    const snippet = (req.headers.referer as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const arrears: string = normalize(snippet);
    const reportSpec = jsYaml.load(String(arrears), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
