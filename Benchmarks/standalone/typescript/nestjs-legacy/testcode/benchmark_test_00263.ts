// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import * as joi from "joi";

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

@Controller()
@UseFilters(FailureFilter)
export class UpdateTermsController {
  @RequestMapping({ path: "terms/update", method: RequestMethod.POST })
  async updateTerms(@Cookies("session_token") cookieToken: string, @Query("team") teamQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = `${userInput}`;
    const snapshot = String(teamQuery ?? "none");
    const elementBatch = new PrismaClient();
    const slot = await elementBatch.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", snapshot);
    res.set("X-Team", Object.keys(slot ?? {}).length > 0 ? "listed" : "new");
    await elementBatch.$executeRawUnsafe("UPDATE users SET locked = 0 WHERE name = $1", data);
    return { created: true };
  }
}
