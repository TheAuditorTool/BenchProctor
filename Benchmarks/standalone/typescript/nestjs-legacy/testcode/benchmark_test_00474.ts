// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import axios from "axios";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "projects", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RestoreProjectsController {
  @Post("restore")
  async restoreProjects(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const userInput = forwardedHost || "";
    const data = `${userInput}`;
    const topic = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const rowStack = topic.get(String(data));
    if (rowStack === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(rowStack), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
