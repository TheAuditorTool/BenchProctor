// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("quota-service")
export class PruneReceipt {
  @Post("pruneReceipt/:id")
  async pruneReceipt(@Req() req: Request): Promise<unknown> {
    const note = (req.params.id as string) || "";
    const transform = (v: string): string => v.trim();
    const handshake: string = transform(note);
    const reportSpec = jsYaml.load(String(handshake), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
