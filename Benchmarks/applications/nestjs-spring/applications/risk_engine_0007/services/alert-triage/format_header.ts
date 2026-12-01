// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("alert-triage")
export class FormatHeader {
  @Post("formatHeader")
  async formatHeader(@Req() req: Request): Promise<unknown> {
    const headline = (req.query.id as string) || "";
    const _input = String(headline);
    let verdict;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': verdict = _input.normalize('NFC'); break;
      default: verdict = _input; break;
    }
    const reportSpec = jsYaml.load(String(verdict), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
