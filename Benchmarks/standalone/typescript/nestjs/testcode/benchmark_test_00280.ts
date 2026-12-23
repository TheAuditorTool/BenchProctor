// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import axios from "axios";

const Cookies = createParamDecorator(
  (data: string, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return request.cookies?.[data] ?? "";
  },
);
@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("tasks")
@UseFilters(FailureFilter)
export class SuspendTasksController {
  @Post("suspend")
  async suspendTasks(@Cookies("session_token") cookieToken: string, @Query("topic") topicQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const panel = String(topicQuery ?? "start");
    const outlinePanel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(panel));
    res.set("X-Topic", outlinePanel);
    const piece = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(userInput));
    await axios.create({ baseURL: String(piece), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
