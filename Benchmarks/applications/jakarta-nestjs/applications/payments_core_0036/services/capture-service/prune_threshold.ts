// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("capture-service")
export class PruneThreshold {
  @Post("pruneThreshold")
  async pruneThreshold(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body as string) || "";
    const _input = String(tagline);
    let ledger;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': ledger = _input.normalize('NFC'); break;
      default: ledger = _input; break;
    }
    const reportSpec = jsYaml.load(String(ledger), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
