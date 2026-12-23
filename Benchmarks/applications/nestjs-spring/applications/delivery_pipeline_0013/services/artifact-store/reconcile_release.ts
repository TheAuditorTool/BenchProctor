// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as jsYaml from "js-yaml";

@Controller({ path: "artifact-store", scope: Scope.DEFAULT })
export class ReconcileRelease {
  @Post("reconcileRelease")
  async reconcileRelease(@Req() req: Request): Promise<unknown> {
    const caption = (await shared.mq.receive("app-events"));
    const text: string = String(caption);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const subject: string = collected.join('');
    const reportSpec = jsYaml.load(String(subject), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
