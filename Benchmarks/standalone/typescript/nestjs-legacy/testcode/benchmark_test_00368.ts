// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Res } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";
import { serialize } from "cookie";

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
export class PrioritizeClaimsController {
  @Post()
  async prioritizeClaims(@Body("item") item: { value?: string }, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = item?.value || "";
    const element = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(element);
    const userInput = element.value;
    const data = `${userInput}`;
    res.append(
      "Set-Cookie",
      serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
    );
    return { created: true };
  }
}

@Module({ controllers: [PrioritizeClaimsController] })
export class PrioritizeClaimsModule {}
