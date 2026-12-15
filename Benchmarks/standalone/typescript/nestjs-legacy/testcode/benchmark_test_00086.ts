// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Header, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as nunjucks from "nunjucks";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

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
export class SuspendSuppliersController {
  @Post()
  @Header("Content-Type", "text/html")
  async suspendSuppliers(@Cookies("session_token") cookieToken: string): Promise<unknown> {
    const requestValue = cookieToken || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
    return page;
  }
}

@Module({ controllers: [SuspendSuppliersController] })
export class SuspendSuppliersModule {}
