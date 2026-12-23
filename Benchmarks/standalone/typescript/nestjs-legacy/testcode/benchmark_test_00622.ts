// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller()
@UseFilters(FailureFilter)
export class SubmitMilestonesController {
  @RequestMapping({ path: "milestones/submit", method: RequestMethod.POST })
  async submitMilestones(@Headers("user-agent") ua: string, @Query("layout") layoutQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = ua || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const passage = String(layoutQuery ?? "index.html");
    const contentSheet = new Set(["config.json", "index.html", "readme.md"]);
    if (!contentSheet.has(passage)) { throw new ForbiddenException({error:"forbidden"}); }
    const outline = "/var/app/data/" + passage;
    res.set("X-Layout", fs.existsSync(outline) ? "custom" : "standard");
    const data = [String(userInput), ""].filter((fragment) => fragment.length > 0)[0] ?? "";
    const checkedPath = "/var/app/data/" + path.basename(data);
    fs.unlinkSync(checkedPath);
    return { created: true };
  }
}
