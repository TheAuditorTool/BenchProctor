// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller({ path: "rollback-service", scope: Scope.DEFAULT })
export class CollectBatch {
  @Post("collectBatch")
  async collectBatch(@Req() req: Request): Promise<unknown> {
    const note = (await shared.mq.receive("app-events"));
    const summary = String(note).split(",").map((part) => part.trim()).join(",");
    const reportSpec = jsYaml.load(String(summary), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
