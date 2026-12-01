// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("deploy-service")
export class AnnotatePolicy {
  @Post("annotatePolicy")
  async annotatePolicy(@Req() req: Request): Promise<unknown> {
    const note = (req.headers["x-custom-header"] as string) || "";
    const _input = String(note);
    let footnote;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': footnote = _input.normalize('NFC'); break;
      default: footnote = _input; break;
    }
    const reportSpec = jsYaml.load(String(footnote), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
